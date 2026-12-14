# Rise Not Fall

Source for [risenotfall.com](https://risenotfall.com/): private, judgment-free information, tools and anonymous community support for erectile dysfunction.

Static pages with a small API, no build step, no dependencies. Deployed on Cloudflare Workers: every push to `main` goes live in about a minute.

## Layout

| Path | What it is |
| --- | --- |
| `public/` | Everything that gets served: pages, `404.html`, `robots.txt`, `sitemap.xml`, icons, share image, self-hosted fonts, `_headers`. |
| `src/worker.js` | API for `/api/*` routes. Every other URL is served straight from `public/`. |
| `migrations/` | Numbered SQL files for the D1 database `risenotfall-db`. |
| `scripts/seo-check.mjs` | SEO gate. Cloudflare runs it before every deploy and aborts the deploy if it fails. |
| `seo.config.json` | Site URL and the `prelaunch` switch (noindex everything until launch). |
| `wrangler.jsonc` | Cloudflare config: Worker name, assets folder, API routing, database binding, 404 handling, pre-deploy check. |
| `CLAUDE.md` | The full working rules and SEO standard for this repo. |

## Working on it

```sh
node scripts/seo-check.mjs   # must pass before every push
```

Open `public/index.html` in a browser to preview, or run `npx wrangler dev` for a local server that behaves like production.

## Before launch

- [ ] Make the "Doctor-reviewed" claims, "Verified" badges and sample threads true, or remove them.
- [ ] Replace the prototype quiz questions with a validated screening tool and clinician-reviewed wording.
- [ ] Replace the `href="#"` on the sponsored "See current offer" link with the real affiliate URL.
- [ ] Add a Cloudflare redirect rule from `www.risenotfall.com` to `risenotfall.com`.
- [ ] Follow "Pre-launch mode" in `CLAUDE.md` to switch indexing on, then submit the sitemap in Google Search Console.

## Disclaimer

This site provides general information and peer support. It does not diagnose, treat or replace advice from a qualified healthcare professional.
