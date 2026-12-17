// Provider reviews, served at /reviews/<provider-id>, and the /reviews index.
// One file per review in site/reviews/<provider-id>.mjs (see site/reviews/README.md).
// Facts and prices come from public/data/providers.json, so they stay in step with /compare.
// No star ratings or Review markup: nobody here has used the services, so a score would be invented.
import { esc, ARROW, crumbsNode, pageNode, sourcesList, niceDate, range, SITE, FORMAT_LABEL, fdaBadge, fdaCell, countWord } from "../layout.mjs";
import { newsletterForm } from "../newsletter.mjs";
import { VS, setReviewLinks } from "./vs.mjs";
import { readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const DIR = join(dirname(fileURLToPath(import.meta.url)), "../reviews");
const PUB = join(dirname(fileURLToPath(import.meta.url)), "../../public");
export const REVIEWS = (
  await Promise.all(
    readdirSync(DIR)
      .filter((f) => f.endsWith(".mjs"))
      .sort()
      .map((f) => import(pathToFileURL(join(DIR, f)).href).then((m) => ({ file: f, ...m.default }))),
  )
).sort((a, b) => b.updated.localeCompare(a.updated) || a.provider.localeCompare(b.provider));

// Comparison pages list the full reviews of the providers they compare.
setReviewLinks((ids) => {
  const rs = ids.map((id) => REVIEWS.find((r) => r.provider === id)).filter(Boolean);
  return rs.length ? `<h2>Full reviews</h2>\n    <ul>${rs.map((r) => `<li><a href="/reviews/${r.provider}">${esc(r.h1)}</a></li>`).join("")}</ul>` : "";
});

const COVER_HELP = "make it with: python3 scripts/make-vs-covers.py (see site/reviews/README.md)";
// Claims we can't make: nobody here has used the services, and there is no medical reviewer.
const BANNED = [
  [/\b(we|I)\s+(tried|tested|used|ordered|took)\b/i, "a claim of hands-on use"],
  [/\b(our|my)\s+(testing|experience with)\b/i, "a claim of hands-on use"],
  [/\b(medically|doctor|clinically)[- ]reviewed\b/i, "a medical-review claim"],

  [/\bverified (expert|reviewer)\b/i, "a verified-expert claim"],
];
const words = (html) => html.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").split(/\s+/).filter(Boolean).length;

function validate(r, ctx) {
  const where = `site/reviews/${r.file}`;
  for (const k of ["provider", "updated", "title", "h1", "description", "lead", "verdict", "facts", "sections", "alternatives", "faq", "sources"]) if (r[k] == null) throw new Error(`${where}: missing "${k}"`);
  if (`${r.provider}.mjs` !== r.file) throw new Error(`${where}: file name must be ${r.provider}.mjs`);
  if (!ctx.provider(r.provider)) throw new Error(`${where}: provider "${r.provider}" is not in providers.json`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.updated)) throw new Error(`${where}: "updated" must be YYYY-MM-DD`);
  if (!r.verdict.text || !(r.verdict.goodFor?.length >= 2) || !(r.verdict.skipIf?.length >= 2)) throw new Error(`${where}: verdict needs text, 2+ goodFor and 2+ skipIf`);
  for (const id of r.alternatives) if (!ctx.provider(id) || id === r.provider) throw new Error(`${where}: alternative "${id}" must be another provider in providers.json`);
  if (r.alternatives.length < 2 || r.alternatives.length > 3) throw new Error(`${where}: list 2 or 3 alternatives`);
  if (r.faq.length < 4) throw new Error(`${where}: at least 4 FAQ entries`);
  if (r.sources.length < 4) throw new Error(`${where}: at least 4 sources`);
  if (!existsSync(join(PUB, `og/review-${r.provider}.png`))) throw new Error(`${where}: no share image public/og/review-${r.provider}.png; ${COVER_HELP}`);
  if (!existsSync(join(PUB, `img/covers/review-${r.provider}.webp`))) throw new Error(`${where}: no cover public/img/covers/review-${r.provider}.webp; ${COVER_HELP}`);
}

// A rating is only allowed when the same sentence says whose it is (Trustpilot, the App Store, the BBB...).
const SCORE = /\b\d(\.\d)?\s*(\/|out of)\s*(5|10)\b|\b\d(\.\d)?\s*stars?\b/gi;
const RATED_BY = /Trustpilot|App Store|Google Play|Google reviews|BBB|Better Business Bureau|Sitejabber/i;

function checkCopy(r, text) {
  const where = `site/reviews/${r.file}`;
  for (const [re, what] of BANNED) {
    const m = text.match(re);
    if (m) throw new Error(`${where}: "${m[0]}" reads as ${what}. Reviews are based on public information; see site/reviews/README.md`);
  }
  for (const sentence of text.replace(/<[^>]+>/g, " ").split(/(?<=[.!?])\s+/)) {
    const m = sentence.match(SCORE);
    if (m && !RATED_BY.test(sentence)) throw new Error(`${where}: "${m[0]}" reads as a rating of our own. Only quote ratings with their source in the same sentence (e.g. Trustpilot).`);
  }
}

export function pages(ctx) {
  for (const r of REVIEWS) validate(r, ctx);
  const n = ctx.providers.providers.length;
  const out = REVIEWS.map((r) => {
    const p = ctx.provider(r.provider);
    const path = `/reviews/${r.provider}`;
    const slug = `review-${r.provider}`;
    const og = `/og/${slug}.png`;
    const go = (place) => `/go/${p.id}?q=review&amp;r=${p.id}&amp;p=${place}`;
    const edProducts = p.products.filter((x) => x.use !== "pe");
    const formats = (q) => [...new Set(q.products.filter((x) => x.use !== "pe").map((x) => x.format))].map((f) => FORMAT_LABEL[f]).join(", ");
    const hasDaily = (q) => q.products.some((x) => x.dosing.includes("daily"));
    const alts = r.alternatives.map((id) => ctx.provider(id));
    const vsLinks = VS.filter((x) => x.providers.includes(p.id));
    const otherReviews = REVIEWS.filter((x) => x.provider !== p.id).slice(0, 6);

    const factRows = [
      ["What it sells", edProducts.map((x) => esc(x.name)).join(", ")],
      ["FDA-approved option?", fdaCell(p)],
      ["Formats", esc(formats(p))],
      ["Price per month", `<strong>${range(p.monthly)}</strong>${p.monthly.note ? `<br><span class="note">${esc(p.monthly.note)}</span>` : ""}`],
      ["Price per dose", `<strong>${range(p.perDose)}</strong>${p.perDose?.note ? `<br><span class="note">${esc(p.perDose.note)}</span>` : ""}`],
      ["Daily option", hasDaily(p) ? "Yes" : "No"],
      ["Help lasting longer", p.pe.offered ? esc(p.pe.note || "Yes") : "No"],
      ["Ongoing care", esc(p.ongoingCare.note)],
      ...r.facts.map(([k, v]) => [esc(k), esc(v)]),
    ];
    const facts = `<div class="table-scroll" role="region" aria-label="${esc(p.name)} key facts" tabindex="0">
<table class="facts-table">
<tbody>
${factRows.map(([k, v]) => `<tr><th scope="row">${k}</th><td>${v}</td></tr>`).join("\n")}
</tbody>
</table>
</div>`;

    const products = edProducts
      .map(
        (x) => `<li><strong>${esc(x.name)}</strong>: ${esc(x.actives.join(" + "))} · ${esc(FORMAT_LABEL[x.format])} · ${x.dosing.join(" or ")} ${fdaBadge(x.fda)}<br><span class="note">Per dose: ${range(x.perDose)}${"monthly" in x ? ` · Per month: ${range(x.monthly)}` : ""}</span></li>`,
      )
      .join("\n");

    const compareTable = `<div class="table-scroll" role="region" aria-label="${esc(p.name)} compared with ${esc(alts.map((a) => a.name).join(" and "))}" tabindex="0">
<table class="price-table alt-table">
<thead><tr><th scope="col">Service</th><th scope="col">Per month</th><th scope="col">Per dose</th><th scope="col">FDA-approved option?</th><th scope="col">Formats</th></tr></thead>
<tbody>
${[p, ...alts].map((q) => `<tr><th scope="row">${q.id === p.id ? esc(q.name) : REVIEWS.some((x) => x.provider === q.id) ? `<a href="/reviews/${q.id}">${esc(q.name)}</a>` : esc(q.name)}</th><td>${range(q.monthly)}</td><td>${range(q.perDose)}</td><td>${fdaCell(q)}</td><td>${esc(formats(q))}</td></tr>`).join("\n")}
</tbody>
</table>
</div>`;

    const prose = r.sections(p, { facts, products, compareTable, provider: ctx.provider, range }).trim();
    const faqHtml = r.faq.map(([q, a]) => `      <details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join("\n");
    checkCopy(r, [r.h1, r.lead, r.verdict.text, ...r.verdict.goodFor, ...r.verdict.skipIf, prose, ...r.faq.flat()].join("\n"));

    const jsonld = [
      {
        "@type": "Article",
        "@id": `${SITE}${path}#article`,
        headline: r.h1,
        description: r.description,
        url: `${SITE}${path}`,
        datePublished: r.published || r.updated,
        dateModified: r.updated,
        inLanguage: "en-US",
        author: { "@id": `${SITE}/#org` },
        publisher: { "@id": `${SITE}/#org` },
        image: `${SITE}${og}`,
        about: { "@type": "Organization", name: p.name, url: p.site },
        isPartOf: { "@id": `${SITE}/#website` },
      },
      crumbsNode(path, [["Reviews", "/reviews"], [r.h1, path]]),
    ];

    const body = `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Review · checked ${niceDate(r.updated)}</span>
    <h1>${esc(r.h1)}</h1>
    <p class="lead">${esc(r.lead)}</p>
    <img class="cover" src="/img/covers/${slug}.webp" width="1200" height="630" alt="${esc(p.name)} review: price, products and FDA status" fetchpriority="high">
    <div class="callout lime short-answer">
      <p><strong>Our verdict</strong></p>
      <p>${esc(r.verdict.text)}</p>
      <div class="verdict-lists">
        <div><p><strong>Good for</strong></p><ul>${r.verdict.goodFor.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
        <div><p><strong>Skip it if</strong></p><ul>${r.verdict.skipIf.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
      </div>
    </div>
    <div class="btns"><a class="btn btn-blue" href="${go("hero")}" rel="sponsored nofollow">Visit ${esc(p.name)} ${ARROW}</a><span class="tag">Sponsored</span></div>
    <p class="note">How we reviewed: we haven’t used ${esc(p.name)} ourselves. This review is based on ${esc(p.name)}’s own pages and terms and on published third-party reviews, checked ${niceDate(r.updated)}. We earn a commission from some services we link to; it never decides our verdict. <a href="/how-we-rank">How we rank</a>.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap narrow">
    <h2>${esc(p.name)} at a glance</h2>
${facts}
    <p class="note">Prices from ${esc(p.name)}’s pages and published reviews, checked ${niceDate(r.updated)}. ${esc(p.name)} sets your final price.</p>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
${prose}
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2>Pros and cons</h2>
    <div class="grid grid-2">
      <article class="card"><h3>Pros</h3><ul>${p.pros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>
      <article class="card"><h3>Cons</h3><ul>${p.cons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></article>
    </div>
    <div class="btns" style="margin-top:18px"><a class="btn btn-blue" href="${go("pros")}" rel="sponsored nofollow">Visit ${esc(p.name)} ${ARROW}</a><span class="tag">Sponsored</span></div>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    <h2>${esc(p.name)} vs the alternatives</h2>
${compareTable}
    <p>${vsLinks.length ? `Head to head: ${vsLinks.map((x) => `<a href="/compare/${x.slug}">${esc(x.h1)}</a>`).join(", ")}. ` : ""}See <a href="/compare">all ${countWord(n)} services side by side</a>, or let the <a href="/quiz/find-your-match#start">1-minute match quiz</a> rank them for you.</p>
  </div>
</section>
${newsletterForm({ segment: "general", source: path, title: "Prices change. We’ll tell you.", text: "A few short welcome emails with straight answers you can actually use, then an email when prices or products change at the big ED services. Discreet subject lines, no spam, unsubscribe any time." })}
<section class="section">
  <div class="wrap narrow prose">
    <h2>Questions people ask</h2>
    <div class="qa">
${faqHtml}
    </div>
    ${otherReviews.length ? `<h2>More reviews</h2>\n    <ul>${otherReviews.map((x) => `<li><a href="/reviews/${x.provider}">${esc(x.h1)}</a></li>`).join("")}</ul>` : ""}
    ${sourcesList(r.sources)}
    <p class="note">General information, not medical advice. Prescription treatment requires a licensed clinician’s approval. Never combine ED medicines with nitrates or poppers.</p>
  </div>
</section>`;
    const wc = words(body);
    if (wc < 1100) throw new Error(`site/reviews/${r.file}: the page has ${wc} words; reviews need at least 1,100 (see site/reviews/README.md)`);
    if (wc > 2600) throw new Error(`site/reviews/${r.file}: the page has ${wc} words; keep reviews under 2,600`);

    return {
      path,
      updated: r.updated,
      title: r.title,
      description: r.description,
      ogType: "article",
      ogTitle: r.h1,
      ogImage: og,
      ogImageAlt: `${p.name} review by Rise Not Fall`,
      jsonld,
      body,
    };
  });

  // ---------- /reviews ----------
  if (REVIEWS.length) {
    const path = "/reviews";
    const description = `Plain-English reviews of US online ED services: what each one sells, real prices, which products are FDA-approved or compounded, and who each suits.`;
    out.push({
      path,
      updated: REVIEWS[0].updated,
      title: "Online ED Service Reviews | Rise Not Fall",
      description,
      ogTitle: "Online ED service reviews",
      ogImage: "/og/compare.png",
      ogImageAlt: "Online ED service reviews by Rise Not Fall",
      jsonld: [pageNode({ path, name: "Online ED service reviews", description }), crumbsNode(path, [["Reviews", path]])],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">${REVIEWS.length} ${REVIEWS.length === 1 ? "review" : "reviews"}</span>
    <h1>Online ED service reviews</h1>
    <p class="lead">What each service sells, what it costs, which products are FDA-approved and which are compounded, and who it suits. Based on each service’s own pages and published reviews, never on paid placement.</p>
    <div class="btns"><a class="btn btn-blue" href="/compare">Compare them side by side ${ARROW}</a><a class="btn btn-line" href="/quiz/find-your-match#start">Rank them for me</a></div>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
    <div class="grid grid-2">
${REVIEWS.map((r) => {
  const p = ctx.provider(r.provider);
  return `      <a class="row-link" href="/reviews/${r.provider}"><span><span class="t">${esc(r.h1)}</span><span class="d">${esc(p.summary)}</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>`;
}).join("\n")}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    <h2>How we review</h2>
    <p>We haven’t used these services ourselves, and we don’t give star ratings, because a score nobody earned by using the service would be made up. Each review uses the service’s own pages and terms, published third-party reviews and regulators’ records, and says where they disagree. Every review covers what the service sells, the prices, whether its products are FDA-approved or compounded, how the online visit works, cancellation and refunds, and who it suits.</p>
    <p>We earn a commission from some services we link to. It never decides a verdict; see <a href="/how-we-rank">how we rank</a>.</p>
    <p class="note">General information, not medical advice. Prescription treatment requires a licensed clinician’s approval.</p>
  </div>
</section>`,
    });
  }
  return out;
}
