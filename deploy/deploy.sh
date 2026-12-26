#!/usr/bin/env bash
# Builds the committed site and puts it on the server: deploy/deploy.sh
#
# Needs .env (see .env.example) for the build and deploy/.env (see deploy/.env.example) for the server.
# Each deploy is its own folder in /var/www/valaria/releases; "current" points at the live one. nginx reads
# the site's rules from two snippets, which the server's own site file must already include: this script
# never edits that file. If anything goes wrong, the previous release and snippets come back.
set -euo pipefail
cd "$(dirname "$0")/.."
URL=https://valaria.bakeralazzawi.com

fail() { echo "$1" >&2; exit 1; }

[[ -z "${HOST:-}" && -f deploy/.env ]] && source deploy/.env
[[ -n "${HOST:-}" ]] || fail "No server to deploy to. Copy deploy/.env.example to deploy/.env and set HOST, or pass HOST=user@server."
[[ -f .env ]] || fail "No .env for the build. Copy .env.example to .env and fill it in."
[[ -z "$(git status --porcelain)" ]] || fail "Commit your changes first."

commit=$(git rev-parse HEAD)
id="$(date +%Y%m%d-%H%M%S)-${commit:0:7}"

# Build from a clean copy of the commit, so nothing uncommitted or left over gets in.
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
git clone -q "$PWD" "$work/site"
git -C "$work/site" checkout -q --detach "$commit"
cp .env "$work/site/.env"
(cd "$work/site" && pnpm install --frozen-lockfile && pnpm generate)
out="$work/site/.output"
hash=$(grep -o "sha256-[A-Za-z0-9+/=]*" "$out/headers.conf" | head -1)
[[ -n "$hash" ]] || fail "The build made no security headers."

tar -C "$out/public" -czf - . \
  | ssh "$HOST" "set -e; d=/var/www/valaria/releases/$id; mkdir -p \$d; tar -xzf - -C \$d; chmod -R a+rX /var/www/valaria"
scp -q "$work/site/deploy/nginx.conf" "$HOST:/etc/nginx/snippets/valaria-site.conf.new"
scp -q "$out/headers.conf" "$HOST:/etc/nginx/snippets/valaria-headers.conf.new"

ssh "$HOST" "ID=$id bash -s" <<'REMOTE'
set -euo pipefail
snippets=/etc/nginx/snippets
backup=/var/backups/valaria/$ID
www=/var/www/valaria

# Not grep -q: it stops reading at the first match, which can end nginx early and count as a failure.
nginx -V 2>&1 | grep http_gzip_static_module >/dev/null || { echo "This nginx has no gzip_static module."; exit 1; }
nginx -T 2>/dev/null | grep '^ *include .*snippets/valaria-site.conf;' >/dev/null \
  || { echo "The server's site file does not include snippets/valaria-site.conf. Add that line to it first."; exit 1; }

mkdir -p "$backup"
readlink "$www/current" > "$backup/current" || true
for name in valaria-site valaria-headers; do
  if [[ -f $snippets/$name.conf ]]; then cp "$snippets/$name.conf" "$backup/$name.conf"; fi
done
cat > "$backup/restore.sh" <<'RESTORE'
#!/usr/bin/env bash
# Puts back what was live before this deploy.
set -euo pipefail
cd "$(dirname "$0")"
[[ -s current ]] && ln -sfn "$(cat current)" /var/www/valaria/current
for name in valaria-site valaria-headers; do
  if [[ -f $name.conf ]]; then cp "$name.conf" "/etc/nginx/snippets/$name.conf"; else rm -f "/etc/nginx/snippets/$name.conf"; fi
done
nginx -t -q && systemctl reload nginx
RESTORE
chmod +x "$backup/restore.sh"

for name in valaria-headers valaria-site; do mv "$snippets/$name.conf.new" "$snippets/$name.conf"; done
ln -sfn "$www/releases/$ID" "$www/current"
if ! nginx -t; then
  "$backup/restore.sh"
  echo "nginx rejected the change. The previous release is back."
  exit 1
fi
systemctl reload nginx
REMOTE

# nginx can accept a reload and still keep its old settings, so ask the live site itself.
for _ in 1 2 3 4 5 6 7 8; do
  sleep 2
  if curl -fsS -D - -o /dev/null "$URL/" | grep -i '^content-security-policy:' | grep -qF "$hash"; then
    echo "Live: $URL ($id)"
    exit 0
  fi
done
ssh "$HOST" "/var/backups/valaria/$id/restore.sh"
fail "The live page did not answer with this build's security headers. The previous release is back."
