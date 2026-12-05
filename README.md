# BitFrost Studio Website

Official website of BitFrost Studio, self-hosted at [bitfrost-studio.mrxmrq.de](https://bitfrost-studio.mrxmrq.de).

Built with SvelteKit (TypeScript, `adapter-node`), served from a Docker container on the homelab behind a Cloudflare Tunnel.

## Develop

Requires Node.js 22.17 or newer. Clone the repo on the homelab (in your own home directory) or locally:

```sh
git clone https://github.com/bitfrost-studio/website.git
cd website
npm install
npm run dev -- --host   # dev server with hot reload, http://<host>:5173
```

Working remotely over SSH, you can also skip `--host` and forward the port instead:
`ssh -L 5173:localhost:5173 <user>@<homelab>`, then open http://localhost:5173.

```sh
npm run check    # type check
npm run lint     # prettier + eslint
npm run format   # auto-format
```

## Content

Most content lives in plain TypeScript files, no CMS needed:

- `src/lib/content.ts`: all texts in English and German (team, labels, ...)
- `src/lib/games.ts`: our games, each gets a page at `/games/<slug>` (download, story, bugs, ...)
- `src/lib/devlog.ts`: devlog posts (copy an entry to add a post)
- `src/lib/site.ts`: contact email and social links (empty URL = shown as "soon")
- `src/routes/[[lang=lang]]/imprint` and `privacy`: legal pages, fill in the `[placeholders]`

English is the default at `/`, German lives under `/de`.

The pixel font is "BitFrost Jersey": Jersey 10 with a round capital A. To rebuild it (e.g. after updating `@fontsource/jersey-10`), run `python3 scripts/patch-font.py` (needs `pip install fonttools brotli`).

## Security

- Strict Content-Security-Policy (only our own origin, nonces for inline scripts), configured in `vite.config.ts`
- Security headers (HSTS, `X-Frame-Options`, `Referrer-Policy`, ...) in `src/hooks.server.ts`
- No cookies, no tracking, no third-party requests: fonts are self-hosted via `@fontsource`

## Branches

- `main`: release branch. Whatever is on `main` gets deployed.
- `dev`: default branch. Feature branches are merged here.
- `feature/<name>`: one branch per feature, branched off `dev`, merged back via pull request.

Every merge into `dev` or `main` needs a pull request with one approval.
Release: open a pull request from `dev` into `main`.

## Deploy (homelab)

After a release is merged into `main`, run on the homelab:

```sh
npm run deploy   # or ./deploy.sh
```

It builds a fresh Docker image from `origin/main`, restarts the `bitfrost-web` container and waits until it is healthy.
It always deploys `main`, never your local branch or uncommitted changes, so it is safe to run from your dev clone.
The footer of every page shows the deployed commit (hover it for the build time).

Your user needs Docker access on the homelab (member of the `docker` group).
