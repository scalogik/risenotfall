// Head-to-head comparison pages ("X vs Y" or "X vs Y vs Z"), served at /compare/<slug>.
// Facts and prices come from public/data/providers.json, so they stay in step with /compare.
import { esc, ARROW, crumbsNode, sourcesList, niceDate, range, SITE, FORMAT_LABEL, fdaBadge, fdaCell, countWord } from "../layout.mjs";
import { newsletterForm } from "../newsletter.mjs";
import { readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

// Every file in site/vs/*.mjs is one page (see site/vs/README.md). Newest first.
const DIR = join(dirname(fileURLToPath(import.meta.url)), "../vs");
export const VS = (
  await Promise.all(
    readdirSync(DIR)
      .filter((f) => f.endsWith(".mjs"))
      .sort()
      .map((f) => import(pathToFileURL(join(DIR, f)).href).then((m) => ({ file: f, ...m.default }))),
  )
).sort((a, b) => b.updated.localeCompare(a.updated) || a.slug.localeCompare(b.slug));

// Per-dose price ranges drawn as bars on a shared $0–$25 scale.
function priceBars(P) {
  const max = 25;
  const order = Object.keys(P);
  return `<div class="price-bars" role="img" aria-label="Price per dose: ${order.map((id) => `${P[id].name} ${range(P[id].perDose)}`).join(", ")}">
${order
  .map((id) => {
    const r = P[id].perDose;
    const left = (r.low / max) * 100, width = ((Math.min(r.high ?? r.low, max) - r.low) / max) * 100;
    return `  <div class="bar-row"><span class="bar-name">${esc(P[id].name)}</span><span class="bar-track"><span class="bar-fill" style="left:${left.toFixed(1)}%;width:${Math.max(width, 3).toFixed(1)}%"></span></span><span class="bar-val">${range(r)}</span></div>`;
  })
  .join("\n")}
  <div class="bar-axis" aria-hidden="true"><span>$0</span><span>$5</span><span>$10</span><span>$15</span><span>$20</span><span>$25</span></div>
</div>`;
}

const PUB = join(dirname(fileURLToPath(import.meta.url)), "../../public");
const COVER_HELP = "make it with: python3 scripts/make-vs-covers.py (see site/vs/README.md)";

// Catches mistakes in a page file with a clear message instead of a crash mid-build.
function validate(v, ctx) {
  const where = `site/vs/${v.file}`;
  const need = ["slug", "providers", "updated", "title", "h1", "description", "lead", "short", "verdicts", "rows", "sections", "picks", "faq", "sources"];
  for (const k of need) if (v[k] == null) throw new Error(`${where}: missing "${k}"`);
  if (`${v.slug}.mjs` !== v.file) throw new Error(`${where}: file name must be ${v.slug}.mjs`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(v.updated)) throw new Error(`${where}: "updated" must be YYYY-MM-DD`);
  if (v.providers.length < 2 || v.providers.length > 3) throw new Error(`${where}: compare 2 or 3 providers`);
  for (const id of v.providers) {
    const p = ctx.provider(id);
    if (!p) throw new Error(`${where}: provider "${id}" is not in providers.json`);
    const vd = v.verdicts[id];
    if (!vd) throw new Error(`${where}: no verdict for "${id}"`);
    if (!p.products.some((x) => x.id === vd.product)) throw new Error(`${where}: verdict product "${vd.product}" is not a ${id} product`);
  }
  const ids = new Set(v.providers);
  for (const [id] of v.short) if (!ids.has(id)) throw new Error(`${where}: "short" names "${id}", which isn't compared on this page`);
  for (const [id] of v.picks) if (!ids.has(id)) throw new Error(`${where}: "picks" names "${id}", which isn't compared on this page`);
  if (v.picks.length !== v.providers.length) throw new Error(`${where}: one pick per provider`);
  if (!existsSync(join(PUB, `og/${v.slug}.png`))) throw new Error(`${where}: no share image public/og/${v.slug}.png; ${COVER_HELP}`);
  if (!existsSync(join(PUB, `img/covers/${v.slug}.webp`))) throw new Error(`${where}: no cover public/img/covers/${v.slug}.webp; ${COVER_HELP}`);
  for (const [label, key] of v.rows) if (typeof key === "object") for (const id of v.providers) if (!key[id]) throw new Error(`${where}: row "${label}" has no text for "${id}"`);
}

// Links to full reviews of the providers on a page. Reviews import VS, so read them lazily.
let reviewLinks = () => "";
export function setReviewLinks(fn) { reviewLinks = fn; }

export function pages(ctx) {
  for (const v of VS) validate(v, ctx);
  return VS.map((v) => {
    const path = `/compare/${v.slug}`;
    const og = `/og/${v.slug}.png`;
    const P = Object.fromEntries(v.providers.map((id) => [id, ctx.provider(id)]));
    const go = (id, place) => `/go/${id}?q=vs&amp;r=${v.slug}&amp;p=${place}`;
    const formats = (p) => [...new Set(p.products.filter((x) => x.use !== "pe").map((x) => x.format))].map((f) => FORMAT_LABEL[f]).join(", ");
    const cell = (key, id) => {
      const p = P[id];
      if (typeof key === "object") return esc(key[id]);
      if (key === "formats") return esc(formats(p));
      if (key === "fda") return fdaCell(p);
      if (key === "perDose") return `<strong>${range(p.perDose)}</strong>`;
      if (key === "monthly") return `<strong>${range(p.monthly)}</strong>`;
    };

    const verdictCards = v.providers
      .map((id, i) => {
        const p = P[id], vd = v.verdicts[id], prod = p.products.find((x) => x.id === vd.product);
        return `<article class="card verdict tone-${vd.tone}">
  <div class="verdict-head"><span class="verdict-tag">${esc(vd.tag)}</span><span class="tag">Sponsored</span></div>
  <h3>${esc(p.name)}</h3>
  <p class="product">${esc(prod.name)} · ${esc(FORMAT_LABEL[prod.format])}</p>
  <div>${fdaBadge(prod.fda)}</div>
  <ul class="facts"><li><span>Per dose</span><strong>${range(prod.perDose || p.perDose)}</strong></li><li><span>Per month</span><strong>${range(p.monthly)}</strong></li><li><span>Daily option</span><strong>${p.products.some((x) => x.dosing.includes("daily")) ? "Yes" : "No"}</strong></li></ul>
  <a class="btn ${i === 0 ? "btn-blue" : "btn-line"} btn-block" href="${go(id, `card-${i + 1}`)}" rel="sponsored nofollow">See ${esc(p.name)} ${ARROW}</a>
</article>`;
      })
      .join("\n");

    const table = `<div class="table-block" data-table-block>
  <div class="scroll-bar"><span class="note">Prices checked ${niceDate(ctx.providers.checked)}.</span><button type="button" class="scroll-cue" data-scroll-more aria-label="Scroll the table to see more columns"><span>More columns</span> ${ARROW}</button></div>
  <div class="table-wrap"><div class="table-scroll sticky-first" role="region" aria-label="${esc(v.h1)} compared. Scrolls sideways." tabindex="0">
    <table class="vs-table">
      <thead><tr><th scope="col"><span class="vh">Feature</span></th>${v.providers.map((id) => `<th scope="col">${esc(P[id].name)}</th>`).join("")}</tr></thead>
      <tbody>
${v.rows.map(([label, key]) => `        <tr><th scope="row">${esc(label)}</th>${v.providers.map((id) => `<td>${cell(key, id)}</td>`).join("")}</tr>`).join("\n")}
        <tr><th scope="row">Visit</th>${v.providers.map((id) => `<td class="visit"><a class="btn btn-blue" href="${go(id, "table")}" rel="sponsored nofollow">Visit<span class="nm">${esc(P[id].name)}</span></a><span class="tag">Sponsored</span></td>`).join("")}</tr>
      </tbody>
    </table>
  </div></div>
</div>`;

    const picks = v.picks
      .map(([id, h, why], i) => `<article class="card pick">
  <div class="verdict-head"><h3>${esc(h)}</h3><span class="tag">Sponsored</span></div>
  <p>${esc(why)}</p>
  <a class="btn btn-dark" href="${go(id, `pick-${i + 1}`)}" rel="sponsored nofollow">Go to ${esc(P[id].name)} ${ARROW}</a>
</article>`)
      .join("\n");

    const jsonld = [
      {
        "@type": "Article",
        "@id": `${SITE}${path}#article`,
        headline: v.h1,
        description: v.description,
        url: `${SITE}${path}`,
        datePublished: v.updated,
        dateModified: v.updated,
        inLanguage: "en-US",
        author: { "@id": `${SITE}/#org` },
        publisher: { "@id": `${SITE}/#org` },
        image: `${SITE}${og}`,
        about: v.providers.map((id) => ({ "@type": "Organization", name: P[id].name, url: P[id].site })),
        isPartOf: { "@id": `${SITE}/#website` },
      },
      crumbsNode(path, [["Compare", "/compare"], [v.h1, path]]),
    ];

    const more = VS.filter((x) => x.slug !== v.slug).slice(0, 6);
    return {
      path,
      updated: v.updated,
      title: v.title,
      description: v.description,
      ogType: "article",
      ogTitle: `${v.h1}: which one fits you?`,
      ogImage: og,
      ogImageAlt: `${v.h1}, compared by Rise Not Fall`,
      jsonld,
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Compared · updated ${niceDate(v.updated)}</span>
    <h1>${esc(v.h1)}</h1>
    <p class="lead">${esc(v.lead)}</p>
    <img class="cover" src="/img/covers/${v.slug}.webp" width="1200" height="630" alt="${esc(v.h1)} compared: price, formats and FDA status" fetchpriority="high">
    <div class="callout lime short-answer"><p><strong>The short answer</strong></p><ul>${v.short.map(([id, t]) => `<li><strong>${esc(P[id].name)}</strong> ${esc(t)}</li>`).join("")}</ul></div>
    <p class="note">We earn a commission from some services we link to. It never decides our picks. <a href="/how-we-rank">How we rank</a>.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
    <h2>At a glance</h2>
    <div class="verdicts${v.providers.length === 2 ? " two" : ""}">
${verdictCards}
    </div>
    <p class="disclose">Sponsored: we may earn a commission if you sign up through these buttons. A licensed clinician decides whether any prescription is right for you.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2>Side by side</h2>
${table}
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
${v.sections(P, { priceBars }).trim()}
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2>Which should you pick?</h2>
    <div class="grid ${v.providers.length === 2 ? "grid-2" : "grid-3"}">
${picks}
    </div>
    <a class="row-link" href="/quiz/find-your-match#start" style="margin-top:16px"><span><span class="t">Still not sure? Get matched in 1 minute</span><span class="d">Six questions rank all ${countWord(ctx.providers.providers.length)} services we cover by how well they fit you.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
  </div>
</section>
${newsletterForm({ segment: "general", source: path, title: "Prices change. We’ll tell you.", text: "A few short welcome emails with straight answers you can actually use, then an email when prices or products change at the big ED services. Discreet subject lines, no spam, unsubscribe any time." })}
<section class="section">
  <div class="wrap narrow prose">
    <h2>Questions people ask</h2>
    <div class="qa">
${v.faq.map(([q, a]) => `      <details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
    <h2>How we compared</h2>
    <p>We compared each service on what it sells, FDA status, price, speed, format and extras, using provider pages and published reviews checked on ${niceDate(ctx.providers.checked)}. Prices change often and vary by dose and plan, so the provider sets your final price. See <a href="/compare">all ${countWord(ctx.providers.providers.length)} services side by side</a>, read <a href="/how-we-rank">how we rank</a>, or work out what treatment would cost you a month with our <a href="/cost">ED medication cost calculator</a>.</p>
    ${reviewLinks(v.providers)}
    ${more.length ? `<h2>More comparisons</h2>\n    <ul>${more.map((x) => `<li><a href="/compare/${x.slug}">${esc(x.h1)}</a></li>`).join("")}</ul>` : ""}
    ${sourcesList(v.sources)}
    <p class="note">General information, not medical advice. Prescription treatment requires a licensed clinician’s approval. Never combine ED medicines with nitrates or poppers.</p>
  </div>
</section>`,
    };
  });
}
