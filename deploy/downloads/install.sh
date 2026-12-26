#!/usr/bin/env bash
# Sets up download stats on the server: deploy/downloads/install.sh
#
# Run it once before deploy.sh, and again after changing anything in this folder.
set -euo pipefail
cd "$(dirname "$0")"

[[ -z "${HOST:-}" && -f ../.env ]] && source ../.env
[[ -n "${HOST:-}" ]] || { echo "No server. See deploy/.env.example." >&2; exit 1; }

tar -czf - log-format.conf send.py valaria-downloads.service | ssh "$HOST" '
set -euo pipefail
new=$(mktemp -d)
trap "rm -rf $new" EXIT
tar -xzf - -C "$new"
conf=/etc/nginx/conf.d/valaria-downloads.conf
if [[ -f $conf ]]; then cp "$conf" "$new/before.conf"; fi
install -m 644 "$new/log-format.conf" "$conf"
if ! nginx -t; then
  if [[ -f $new/before.conf ]]; then cp "$new/before.conf" "$conf"; else rm "$conf"; fi
  echo "nginx rejected the log format, so nothing changed."
  exit 1
fi
systemctl reload nginx
install -D -m 644 "$new/send.py" /usr/local/lib/valaria-downloads/send.py
install -m 644 "$new/valaria-downloads.service" /etc/systemd/system/valaria-downloads.service
systemctl daemon-reload
systemctl enable valaria-downloads.service
systemctl restart valaria-downloads.service
sleep 2
systemctl is-active valaria-downloads.service
'
