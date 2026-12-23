# Daily provider review (`/reviews/<provider-id>`)

Each run adds **one new provider** to `public/data/providers.json` and publishes **one detailed review** of it. A scheduled task follows this brief every day. The reference review is `site/reviews/oak.mjs`; copy its shape.

Adding the provider is what makes it appear everywhere else, with no other edits: `/compare`, the match quiz, the cost calculator (products with a price per dose), the `/go/<id>` redirect (from the provider's `site`, via the generated `src/provider-sites.js`) and the provider counts in page copy.

## Steps

1. Pull the latest `main`. Read `CLAUDE.md`, then this file.
2. Take the first entry of `next` in `site/reviews/queue.json`. If its `id` is already in `providers.json`, move it to `done` and take the next one.
3. **Eligibility check.** Research the provider on the web today, starting with its own site, terms and FAQ. List it only if **all** of these hold:
   - It serves patients in the US and sells prescription ED treatment (sildenafil, tadalafil, vardenafil or avanafil, as generic, brand or compounded), with published prices.
   - A US-licensed clinician reviews each patient (online form or visit) before prescribing. Never list a site that sells prescription drugs without a prescription.
   - Prescriptions are filled by a licensed US pharmacy (named on its site or in a published review), or the service shows LegitScript or NABP certification.
   - It isn't a dietary supplement or "herbal ED pill" brand, and there's no current FDA warning letter about its ED products (search "FDA warning letter <name>").
   If it fails, move it to `rejected` with `"reason"` and `"date"`, commit nothing else for it, and go to the next entry. Never relax these rules.
4. **Add the provider** to `providers.json`, at the end of `providers`, with every field the others have (see `oak` for a provider that doesn't publish a price per dose):
   - `id`: lowercase, hyphenated (use the queue's id). `site`: the provider's ED page or home page, https.
   - `products`: one entry per ED product. `fda` is `"fda-generic"` (FDA-approved generic), `"fda-brand"` (Viagra, Cialis, Levitra, Stendra) or `"compounded"`. `format` is one of `tablet`, `chewable`, `sublingual` (under the tongue), `odt` (melts in the mouth). If none fits, use the closest and say so in your report; don't add a new format. `multi: true` for more than one active ingredient. Lasting-longer-only products get `"use": "pe"`.
   - Prices: `monthly` (required) and `perDose` as ranges from the provider's pages and published reviews; `null` where unpublished. Never invent or average a figure no source gives.
   - `pros`, `cons` (2–3 each), `ongoingCare`, `pe`, `fastOnset` (the provider's own claim, attributed, or `null`), at least 2 `sources`, and `"added": "<today>"`. Leave the top-level `"checked"` date alone.
   - The build validates the entry and stops with a clear message if something is missing or wrong.
5. **Write the review** as `site/reviews/<id>.mjs`, same shape as `oak.mjs`: `title` (max 60 characters with " | Rise Not Fall"), `h1`, `description` (70–160), `lead`, `verdict` (text, 2–3 `goodFor`, 2–3 `skipIf`), extra `facts` rows (company, online visit, pharmacy, states, billing, refunds, insurance, contact: whatever you could confirm), 2–3 `alternatives` (the closest existing providers), `sections`, at least 4 `faq`, at least 4 `sources`, `published` and `updated` = today.
   - Sections: what the company is; each ED product (what's in it, FDA status, doses if published); prices and what's included; how the visit works; cancellation, refunds and fine print; "Is <name> legit?" (licensing, pharmacy, LegitScript, FDA letters, Trustpilot or BBB with source and date). Insert `${h.products}` where the product list belongs.
   - The page must have 1,100–2,600 words (the build counts).
6. **Content rules** (the build blocks some of these):
   - We haven't used the service. Never write "we tried", "we tested", "in our experience", or anything implying hands-on use, a medical reviewer or a verified expert.
   - No star ratings or scores of our own. A third-party rating is fine only with its source in the same sentence ("4.4 out of 5 on Trustpilot, as of …").
   - Compounded products are always "compounded" and "not FDA-approved"; never "generic Viagra", "the same as" a brand, or FDA-approved.
   - Attribute every provider claim ("Oak says…"). Where sources disagree, say so and give both. No medical advice beyond: a clinician decides; never with nitrates.
   - Be fair: say what's good and what's missing. The verdict must not depend on whether we earn from the provider.
7. **Cover image:** run `python3 scripts/make-vs-covers.py`. It makes `public/og/review-<id>.png` and `public/img/covers/review-<id>.webp`. The build fails without them.
8. **Head-to-heads:** append two matchups for the new provider to the end of `next` in `site/vs/queue.json`, against its two closest existing rivals, e.g. `{ "slug": "bluechew-vs-oak", "providers": ["bluechew", "oak"] }` (existing provider first). Skip any pair already queued or published, in either order.
9. Move the queue entry to `done` with today's date.
10. Run `node scripts/build-pages.mjs`, then every check in `build.command` in `wrangler.jsonc`. Fix every error in your own files; never loosen a check.
   - **Another review goes over 2,600 words.** Each review lists up to six other reviews under "More reviews", so a new review can push an older one over the limit. Switching to another provider doesn't help, because any new review does the same. Instead, cut just enough words from that older review's prose to fit (owner's instruction, 2026-12-23). Only reword or drop filler. Never remove or change a fact, figure, date, attribution, source, safety warning, compounded/FDA statement, the verdict or the FAQ, and leave its `updated` date alone. Commit the trim separately, before your provider commit ("Trim <Name> review to stay under the review word limit"), and list the exact words you cut in your report. If it can't fit without losing a fact, stop and report.
11. Commit everything in one commit ("Add <Name> and its review"): `providers.json`, `src/provider-sites.js`, the review, both queues, the cover files and the regenerated `public/` files. Push to `main`. If the push is rejected because `main` moved, reset to `origin/main`, re-apply your source files (providers.json entry, review, both queues), re-run the cover script, rebuild and push again.
12. Confirm the Cloudflare build for the commit succeeds.

## Don't

- Don't edit other providers' entries, other pages (except the word-limit trim in step 10), `site/pages/*.mjs`, `seo.config.json`, `robots.txt`, the newsletter or the Worker (`src/provider-sites.js` is generated, so committing it is fine).
- Don't add affiliate links: the owner adds those in `src/affiliates.js`.
