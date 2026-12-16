# Head-to-head pages ("X vs Y")

Each file here (except this README and `queue.json`) is one page at `/compare/<slug>`, built by `site/pages/vs.mjs`. The reference page is `rugiet-vs-bluechew-vs-hims.mjs`: copy its shape exactly.

A scheduled task publishes one new page a day from `queue.json`. This file is its brief. Follow every rule: these pages go straight to production on a health (YMYL) site, and a wrong or thin page hurts the whole domain.

## Daily run, step by step

1. Read `CLAUDE.md`, this README, `queue.json`, `public/data/providers.json` and the reference page.
2. **Pick the page.**
   - First, if a provider in `providers.json` appears in no published or queued slug, add its pairs with every other provider to the **front** of `next`.
   - Take the first entry of `next`. If a page with that slug already exists, move it to `published` and take the next one.
   - If `next` is empty: don't write a new page. Refresh the oldest page instead (re-check its facts, update its `updated` date), and tell the owner the rotation is finished so they can add providers.
3. **Re-check the facts for those providers on the web, today.**
   - Check products, prices per dose and per month, formats, daily and lasting-longer options, onset claims, FDA status, and any new FDA warning letters.
   - Prefer the provider's own pages, FDA, DailyMed, and reputable reviews that show their check date.
   - If something changed, update `providers.json` and set its `checked` date to today. This also updates `/compare` and the quiz results.
   - **Always publish.** The owner decided (2026-12-15) that a run never stops because facts are uncertain. When sources conflict or a price can't be confirmed, use an approximate range drawn from what the sources do say, label it approximate on the page, say briefly that the sources disagree or that it's unconfirmed, and attribute it. Never invent a figure no source supports, and never present an approximation as confirmed. Leave out a fact only when no source gives anything to go on.
4. **Write `site/vs/<slug>.mjs`**, an `export default { ... }` object with the same fields as the reference page:
   - `slug`, `providers` (ids from `providers.json`), `updated` (today, `YYYY-MM-DD`).
   - `title`: "<A> vs <B> (2026 comparison) | Rise Not Fall" or similar, 25–60 characters, unique.
   - `h1`, `description` (70–160 characters, unique), `lead`, `card` (one line for the `/compare` list).
   - `short`: one line per provider, "<Name> if you …". It must be the honest answer.
   - `verdicts`: per provider, `tag` ("Best for …"), `tone` (`blue`, `lime` or `ink`, each used once), and `product` (an id from that provider's `products` that fits the tag).
   - `rows`: table rows; reuse the computed keys `"formats"`, `"fda"`, `"perDose"`, `"monthly"`, and write per-provider text for the rest.
   - `sections: (P, h) => \`…\``: the article body in HTML. Include `${h.priceBars(P)}` in the price section.
   - `picks` (one per provider), `faq` (4–5 real questions people search for these brands), `sources` (every fact on the page traceable to one).
5. **Make the cover image:**
   ```sh
   python3 scripts/make-vs-covers.py
   ```
   It writes `public/og/<slug>.png` (share image) and `public/img/covers/<slug>.webp` (cover shown under the intro) for every page that lacks them, from the slug's provider names. The build fails without both files. If Pillow or Playwright is missing, run `pip install --break-system-packages pillow playwright`; if no Chrome is installed, also run `python3 -m playwright install chromium`. When you refresh a page into a new year, remake its cover with `python3 scripts/make-vs-covers.py <slug>` so the year on it matches.
6. Check the copy against the rules below, then run:
   ```sh
   node scripts/build-pages.mjs
   node scripts/build-pages.mjs --check
   node scripts/seo-check.mjs
   ```
   Fix every error and warning. Then count the words in `<main>` of the generated page: aim for 1,100–1,500, never under 1,000.
7. Move the slug from `next` to `published` in `queue.json`. Commit everything, including the two cover files, in one commit ("Add <A> vs <B> comparison") and push to `main`.
8. Check that the Cloudflare build for the commit succeeds:
   ```sh
   gh api repos/scalogik/risenotfall/commits/<sha>/check-runs
   ```
   If it fails but both checks pass locally, push one empty "Retry deploy" commit. If that fails too, stop and tell the owner.

## Content rules (non-negotiable)

- **Angle:** each page answers its own question. Lead with the real difference between these providers, not a repeat of another page. For pairs, go deeper on the two than a three-way page would.
- **Compounded products** are always called compounded and not FDA-approved. Never call them "generic Viagra/Cialis", "FDA-approved", "the same as" a brand, "clinically proven" or "FDA-registered". FDA-approved generics may be called that.
- **Provider claims** (onset speed, "lasts up to …") are always attributed: "Rugiet says …". Label facts come from the FDA label.
- **No invented facts:** no star ratings, "doctor-reviewed" claims, testimonials or user counts unless sourced. No medical promises.
- **Prices:** ranges only, matching `providers.json`, with the checked date shown (the template does this).
- **Safety line:** keep "A licensed clinician decides…" and the nitrates line (the template does this).
- **Fair:** say what each provider does well and badly. The pick that fits the reader comes first; commission never decides.
- **Tone:** plain US English, direct, warm, never sexual or shaming. Sentence-case headings. No "In conclusion", no filler.
- **Affiliate and newsletter:** the template places Sponsored buttons (cards, table, picks) and the newsletter block. Don't add affiliate links inside the explanatory sections.

## Cover image

Every page has one cover, made by `scripts/make-vs-covers.py` (step 5): the site logo on the header's black, a lime "Compared · <year>" chip, the provider names with "vs" in lime, and one fixed line. The same design serves as the share image (`og:image`, 1200×630 PNG) and the on-page cover (WebP, about 20 KB). Don't hand-make or edit covers: change the script and run it with `--all` so every page stays consistent. Never put prices, claims or provider logos on a cover.
