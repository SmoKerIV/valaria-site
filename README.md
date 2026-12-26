# Valaria website

The website of Valaria, a hard, turn-based dungeon roguelite in development for Windows, Mac and Linux:
[valaria.bakeralazzawi.com](https://valaria.bakeralazzawi.com).

**Looking for the game?** The downloads are on the site and in this repository's
[releases](https://github.com/SmoKerIV/valaria-site/releases/latest).

## Run it

You need [pnpm](https://pnpm.io) and the Node version in `.node-version`.

```sh
pnpm install
cp .env.example .env
pnpm dev
```

`pnpm dev` answers the scoreboard with made-up runs. `MOCK_SCOREBOARD=empty pnpm dev` and
`MOCK_SCOREBOARD=down pnpm dev` show its other two states.

## Build it

```sh
pnpm generate
```

This writes plain files to `.output/public`, and to `.output/headers.conf` the security headers nginx sends with
them. The content security policy lists the hash of every inline script and style, so the headers only fit the
build they came from. The build stops if `NUXT_PUBLIC_SCOREBOARD_URL` is missing.

`pnpm lint` and `pnpm typecheck` check the code.

## Where things are

- `app/pages`: the pages. `app/error.vue` is the 404 page.
- `app/pages/privacy.vue` says what is recorded and for how long. Change it, and its date, whenever that changes.
- `app/data`: the words and facts the pages show: enemies, party, downloads.
- `app/assets/css/main.css`: colours, type and the button.
- `scripts/finish.mjs`: runs after the build. Hashes, headers and compression.
- `deploy`: the nginx rules, and the script that puts a build on the server. It reads the server from
  `deploy/.env` (see `deploy/.env.example`).
- `deploy/downloads`: download stats. The download links go through `/get/` on the site, nginx logs each one and
  sends the visitor on to GitHub, and a small service passes the log to Umami. `install.sh` sets it up.

## Fonts

IM Fell English, by Igino Marini, and the digits of Noto Serif, both under the SIL Open Font License 1.1. The
licence text is in `app/assets/fonts`.
