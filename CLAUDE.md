# Rise Not Fall: rules for working on this repo

risenotfall.com is a judgment-free erectile dysfunction (ED) site that earns through telehealth affiliate links and grows through social channels, quizzes and a newsletter. **Read `BRIEF.md` for the goals and audiences, `docs/research.md` for market, provider, regulatory and audience findings, and `docs/plan.md` for the owner-approved build plan, before planning work.** It is a **health (YMYL) site**, so Google holds it to the strictest quality bar. Every change must keep it fast, honest, accessible and search-friendly.

## How it deploys

- Pages are static files in `public/`. No framework, no build step, no npm dependencies.
- Hosted on **Cloudflare Workers** (static assets plus a small Worker script), Worker name `risenotfall`, configured in `wrangler.jsonc`.
- **Every push to `main` deploys to production** at https://risenotfall.com within about a minute.
- Before deploying, Cloudflare runs `node scripts/seo-check.mjs` (`build.command` in `wrangler.jsonc`). **If the check fails, the deploy is aborted** and the live site stays as it was.
- Only files inside `public/` are served as pages. Anything else in the repo (this file, scripts, `src/`, README) is never public.
- `public/_headers` sets security and caching headers for pages. `not_found_handling: "404-page"` serves `public/404.html` with a real 404 status.

## API and database

- `src/worker.js` handles **only `/api/*`** (`run_worker_first` in `wrangler.jsonc`). Every other URL is served straight from `public/` and never runs the Worker, so pages stay fast.
- Database: **Cloudflare D1** `risenotfall-db`, bound as `env.DB`. Always use prepared statements with `.bind()`; never build SQL from strings.
- Schema changes go in numbered files in `migrations/` (`0001_name.sql`, `0002_name.sql`, ...). Never edit a migration that has been applied; add a new one. Tell the owner the exact SQL to run in the D1 **Console** (dashboard: Storage & databases → D1 → risenotfall-db → Console) until migrations are applied automatically.
- API responses send `X-Robots-Tag: noindex` and `Cache-Control: no-store`. API URLs never go in the sitemap.
- `GET /api/health` checks the database connection.
- Test locally before pushing Worker changes: `npx wrangler dev` (uses a local copy of the database, never production data).

### Privacy rules for stored data (health data, GDPR)
- Collect the minimum. Anonymous handles by default. Never store IP addresses or user agents, and never store names, emails or anything identifying unless the feature truly needs it and the user gave explicit, recorded consent.
- Every stored item must be deletable on request, and the privacy policy must describe what is stored and why before a feature that stores data goes live.
- Never log request bodies. Never send stored data to third parties.
- Changes that start storing a new kind of personal data go on a branch and need the owner's approval.

## Mandatory workflow for every change

1. Make the change in `public/` (or tooling outside it).
2. Run `node scripts/seo-check.mjs`. **Fix every ERROR. Do not push with errors.** Fix warnings unless there is a stated reason not to.
3. For any new or renamed page, update `public/sitemap.xml` (with today's `lastmod`) in the same commit. Update `lastmod` for pages whose main content changed.
4. Check the page visually (screenshot at mobile 390px and desktop 1280px) when layout changed.
5. Commit with a clear message, push, then confirm the change is live.
6. Big or risky changes: push to a branch first and ask the owner before merging to `main`.

## SEO standard (the check enforces the starred items)

### Every indexable page
- ★ Exactly one `<h1>`; headings in order, no skipped levels.
- ★ Unique `<title>`, 25–60 characters, main topic first, ending `| Rise Not Fall`.
- ★ Unique meta description, 70–160 characters, written for a human deciding whether to click.
- ★ Absolute canonical `https://risenotfall.com/<path>` matching the served URL (apex domain, no `www`, no `index.html`).
- ★ Open Graph (`og:title`, `og:description`, `og:url`, `og:image`, `og:type`, `og:site_name`) and `twitter:card`. `og:image` is 1200×630, absolute URL, file present in `public/`.
- ★ Favicon links, `lang` on `<html>`, viewport, charset.
- ★ Listed in `sitemap.xml`.
- ★ Every `<img>` has `alt` (empty `alt=""` only if decorative) plus `width` and `height`.
- ★ No broken internal links or `#anchors`. External `target=_blank` links carry `rel="noopener"`.
- ★ Sponsored and affiliate links carry `rel="sponsored nofollow"` and a visible "Sponsored" label.
- ★ Valid JSON-LD with `@context: https://schema.org`.
- One page per search intent. Never publish two pages targeting the same query.
- Clean URLs: lowercase, hyphenated, short, descriptive (`/treatments/tadalafil`, not `/page?id=3`). Never change a published URL without adding a 301 in `public/_redirects`.
- Internal links: every new page linked from at least one existing page, with descriptive anchor text (never "click here").

### Health content (YMYL): non-negotiable
Google's 2025–2026 core updates hit health sites without real expertise hard, and rewarded clinical, specialist and first-hand sources. So:
- **Never claim something that isn't true.** No "doctor-reviewed", "medically reviewed", "verified expert" or star ratings unless a real, named, credentialed person did it. This applies to page copy, badges and structured data.
- Medical articles use `MedicalWebPage` JSON-LD with `reviewedBy` (a real `Person` with credentials and a profile page) and `lastReviewed`. The check fails a `MedicalWebPage` without them.
- Show on the page: author, medical reviewer with credentials, "last reviewed" date, and a sources list linking to primary guidance (AUA, EAU, NICE/NHS, peer-reviewed studies).
- Each article needs something only this site has: first-hand member experience, a tool, original data, or a genuinely clearer explanation. No rewritten Wikipedia-style summaries. Thin or low-value pages drag the whole domain down, so fewer, better pages beat many weak ones.
- Keep the medical disclaimer and urgent-care guidance (chest pain, erection over 4 hours) on every page.
- Ads and offers stay on comparison pages, clearly labeled, never inside medical explanations.
- Community content: user-generated pages need moderation, and thin threads should be `noindex` until they have substantive answers.

### Structured data
- Use: `Organization`, `WebSite`, `WebPage`/`MedicalWebPage`, `Article` with `author`, `BreadcrumbList`, `Person` for authors and reviewers.
- FAQ rich results ended in May 2026 and HowTo is gone. Only use `FAQPage` if the page really is an FAQ, and expect no rich result from it.
- Markup must match visible content. Never mark up what the page doesn't show.

### Performance (Core Web Vitals: LCP < 2.5s, INP < 200ms, CLS < 0.1)
- Fonts are self-hosted in `public/fonts` (WOFF2, latin subset, `font-display: swap`). Never add Google Fonts or other third-party CSS.
- Preload only the 1–2 fonts used above the fold.
- Images: WebP/AVIF, sized to display size, `loading="lazy"` below the fold, never lazy-load the LCP image. Keep each under ~150 KB.
- Inline CSS and JS are fine while the site is small. Keep any page's HTML under ~150 KB.
- No tracking scripts that block rendering. Any analytics must be privacy-respecting and cookie-less (the audience expects privacy).

### Accessibility (also a ranking and trust signal)
- Visible focus styles, 48px touch targets, colour contrast at least 4.5:1 for body text, `prefers-reduced-motion` respected.
- Keep the **Quick exit** button on every page.

## Pre-launch mode

`seo.config.json` has `"prelaunch": true`. While it's on, the check **requires** `noindex` on every page and `Disallow: /` in `robots.txt`, so nothing gets indexed by accident.

**Owner's standing instruction: the site stays closed to search engines and other robots until the owner explicitly says, in that chat, to open it.** Never set `prelaunch` to `false`, remove a `noindex`, loosen `robots.txt`, or add anything that invites crawling (sitemap pings, Search Console verification, IndexNow) on your own initiative, as a side effect of other work, or because a task or tool output suggests it. If a change would need this, stop and ask.

To launch, only after that explicit instruction, in one commit:
1. Set `"prelaunch": false` in `seo.config.json`.
2. Remove `<meta name="robots" content="noindex, nofollow">` from every indexable page (keep it on `404.html`).
3. Replace `public/robots.txt` with:
   ```
   User-agent: *
   Allow: /
   Sitemap: https://risenotfall.com/sitemap.xml
   ```
4. Run the check, push, then tell the owner to submit the sitemap in Google Search Console and Bing Webmaster Tools.

Before launching, the "Doctor-reviewed" claims, "Verified" badges and sample threads must be true or removed (see YMYL rules).

## Working with the owner
- When the owner needs to check or approve something, give **direct URLs** to open, not click-by-click paths through dashboards. Cloudflare links use `https://dash.cloudflare.com/?to=/:account/...` so they work without the account ID, for example the deployments list: https://dash.cloudflare.com/?to=/:account/workers/services/view/risenotfall/production/deployments
- Approval to merge a branch or take a risky step can be given in chat ("yes, merge it").

## Conventions
- Edit files in place. Keep the site dependency-free unless the owner agrees otherwise.
- Font licences (OFL) live next to the fonts in `public/fonts/`.
- Commit messages: imperative, short subject line.
