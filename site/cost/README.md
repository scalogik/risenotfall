# Monthly pharmacy price check (/cost pages)

The five price pages (`/cost`, `/cost/viagra`, `/cost/sildenafil`, `/cost/cialis`, `/cost/tadalafil`) get every pharmacy figure from **`site/cost/prices.json`**. Page copy, row notes and the calculator are all built from that file. A monthly scheduled task follows this brief. **Edit only `prices.json`**; never type prices into `site/pages/cost.mjs`.

Online-service prices for generic and compounded products come from `public/data/providers.json`, which the daily comparison job keeps current. Don't touch them here.

## Steps

1. Pull the latest `main`. Read `CLAUDE.md`, then this file.
2. **Pharmacy check (`pharmacyCheck`).** Find eDrugstore's article for the current month, titled like "Viagra and Sildenafil Prices at CVS / Target, <Month YYYY>" (the URL in `sources["edrugstore-viagra"]` is usually updated in place). Copy the per-tablet price for Viagra 100 mg and sildenafil 100 mg at each pharmacy in its table. Set `month` to the article's month ("January 2027"). If this month's article isn't out yet, leave this block unchanged.
3. **Quotes (`retail[].low` / `retail[].high`, `otherQuotes`).** Re-check each quote at its source: the price, the number of tablets (`qty`) and what it is (`what`). If a source changed its number, update it. If a source is gone or no longer gives the figure, find another reputable source for the same thing (Drugs.com, GoodRx, SingleCare, Optum Perks, a big pharmacy, or a provider's own page), add it to `sources` with a title, and point the quote at it.
4. **Brand prices online (`brandOnline`, `providerOverrides`).** Re-check Hims's brand Viagra and Cialis prices and its tadalafil prices on Hims's own pages. Update the figure and the `note`.
5. If two sources disagree a lot for the same item, keep both ends and set `"approximate": true` on that `retail` row. The page then says so.
6. Set `"checked"` to today's date (YYYY-MM-DD). In `site/pages/cost.mjs`, set `UPDATED` to today too, so the sitemap's lastmod moves.
7. Run `node scripts/build-pages.mjs`, then every check in `build.command` in `wrangler.jsonc`. The build validates `prices.json` and stops on a missing source, a blank price, or a low end above the high end: fix the data, don't loosen the check.
8. Read the five pages' short answers in the built HTML and make sure they still make sense (for example, generic still cheaper than brand). If a change makes a sentence untrue, tell the owner instead of editing page copy.
9. Commit only `site/cost/prices.json`, `site/pages/cost.mjs` (the `UPDATED` line) and the regenerated files in `public/`, in one commit ("Update pharmacy prices for <Month YYYY>"), and push to `main`. If the push is rejected because `main` moved, reset to `origin/main`, re-apply your `prices.json` and `UPDATED` changes, rebuild and push again.
10. Confirm the Cloudflare build for the commit succeeds.

## Rules

- Never invent a figure. Every number needs a source that shows it today.
- Prices are cash prices without insurance, in US dollars.
- Never call a compounded product the same as a brand or a generic, or FDA-approved.
- Don't change page copy, layout, other pages, `seo.config.json`, `robots.txt`, the newsletter or the Worker. If something needs a copy change, report it.
