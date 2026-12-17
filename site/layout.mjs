// Shared page shell for Rise Not Fall: <head>, header, footer and JSON-LD helpers.
// Used by scripts/build-pages.mjs. No dependencies.

export const SITE = "https://risenotfall.com";
export const BRAND = "Rise Not Fall";
// Sitemap lastmod for pages that don't set their own `updated`. Bump a page's `updated` when its main content changes.
export const DEFAULT_UPDATED = "2026-12-14";

// Operator details, shown in the footer, on the legal pages and in Organization structured data.
export const COMPANY = {
  name: "Scalogik LLC",
  email: "contact@risenotfall.com",
  street: "63 N. Burritt Ave, Room 100 East PMB1295",
  city: "Buffalo",
  region: "WY",
  postal: "82834",
  country: "United States",
};
export const ADDRESS_HTML = `<address class="addr">${COMPANY.name}<br>63 N. Burritt Ave<br>Room 100 East PMB1295<br>${COMPANY.city}, ${COMPANY.region} ${COMPANY.postal}<br>${COMPANY.country}</address>`;

export const esc = (s) =>
  String(s ?? "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// Formats an ISO date (2026-12-14) as "Dec 14, 2026".
export function niceDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  const mon = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][m - 1];
  return `${mon} ${d}, ${y}`;
}

export const ARROW = `<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

// The logo (icon + RISE NOT FALL) is one SVG drawn from the Archivo glyph outlines: public/assets/logo.svg.

// On quiz pages: if the visitor came by a direct quiz link (#start or a social ?s= tag), paint the quiz
// colour until quiz.js opens the first question. Removed after 3s as a safety net if the script fails.
const QUIZ_PENDING = `<script>(function(){var l=location,d=document.documentElement;if(l.hash==="#start"||/[?&]s=(tt|ig|fb|rd|qa|yt)(&|$)/.test(l.search)){d.classList.add("qz-pending");setTimeout(function(){d.classList.remove("qz-pending")},3000)}})()</script>
`;

// Main menu. Items marked mobile only show in the phone menu, where there's room for every quiz.
const NAV = [
  ["/quiz/physical-or-mental#start", "Physical or mental?", "mobile"],
  ["/quiz/performance#start", "Performance profile", "mobile"],
  ["/quiz/performance-anxiety#start", "Beat the nerves", "mobile"],
  ["/quiz/find-your-match#start", "Which service fits me?", "mobile"],
  ["/#quizzes", "Quizzes", "desktop"],
  ["/compare", "Compare"],
  ["/cost", "Prices"],
  ["/how-we-rank", "How we rank"],
  ["/about", "About", "mobile"],
];

const FOOT_NAV = [
  ["/quiz/physical-or-mental#start", "Physical or mental? quiz"],
  ["/quiz/performance#start", "Performance profile quiz"],
  ["/quiz/performance-anxiety#start", "Beat the nerves quiz"],
  ["/quiz/find-your-match#start", "Which service fits me? quiz"],
  ["/compare", "Compare services"],
  ["/cost", "ED medication cost calculator"],
  ["/reviews", "Service reviews"],
  ["/how-we-rank", "How we rank"],
  ["/about", "About"],
  ["/contact", "Contact"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
  ["/affiliate-disclosure", "Affiliate disclosure"],
];

// ---------- JSON-LD ----------
export const orgNode = () => ({
  "@type": "Organization",
  "@id": `${SITE}/#org`,
  name: BRAND,
  legalName: COMPANY.name,
  url: `${SITE}/`,
  email: COMPANY.email,
  address: { "@type": "PostalAddress", streetAddress: COMPANY.street, addressLocality: COMPANY.city, addressRegion: COMPANY.region, postalCode: COMPANY.postal, addressCountry: "US" },
  logo: { "@type": "ImageObject", url: `${SITE}/icon-512.png`, width: 512, height: 512 },
});
export const siteNode = () => ({
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  name: BRAND,
  url: `${SITE}/`,
  inLanguage: "en-US",
  publisher: { "@id": `${SITE}/#org` },
});
export function pageNode({ path, name, description, type = "WebPage", about = true, extra = {} }) {
  const node = {
    "@type": type,
    "@id": `${SITE}${path}#webpage`,
    url: `${SITE}${path}`,
    name,
    description,
    isPartOf: { "@id": `${SITE}/#website` },
    inLanguage: "en-US",
    ...extra,
  };
  if (about) node.about = { "@type": "MedicalCondition", name: "Erectile dysfunction", alternateName: "ED" };
  return node;
}
export function crumbsNode(path, trail) {
  // trail: [[name, path], ...] excluding Home
  const items = [["Home", "/"], ...trail];
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE}${path}#breadcrumbs`,
    itemListElement: items.map(([name, p], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${SITE}${p}` })),
  };
}

// ---------- shell ----------
export function render(p, ctx) {
  const url = SITE + p.path;
  const ogImage = SITE + (p.ogImage || "/og-image.png");
  const graph = { "@context": "https://schema.org", "@graph": [orgNode(), ...(p.jsonld || [])] };
  const robots = ctx.prelaunch ? `<meta name="robots" content="noindex, nofollow">\n` : "";
  const current = (href) => (href === p.path ? ` aria-current="page"` : "");
  // hub.js (anonymous daily counts, see src/worker.js) must load before site.js, which uses window.hub.
  const scripts = [`<script src="/assets/hub.js?v=${ctx.v["hub.js"]}" data-endpoint="/api/event" defer></script>`, `<script src="/assets/site.js?v=${ctx.v["site.js"]}" defer></script>`]
    .concat((p.scripts || []).map((s) => `<script src="/assets/${s}?v=${ctx.v[s]}" defer></script>`))
    .join("\n");
  const bodyAttrs = Object.entries(p.bodyData || {})
    .map(([k, v]) => ` data-${k}="${esc(v)}"`)
    .join("");

  return `<!DOCTYPE html>
<!-- Generated by scripts/build-pages.mjs from ${p.source}. Edit the source, then run: node scripts/build-pages.mjs -->
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${robots}<title>${esc(p.title)}</title>
<meta name="description" content="${esc(p.description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#111111">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<meta property="og:type" content="${p.ogType || "website"}">
<meta property="og:site_name" content="${BRAND}">
<meta property="og:title" content="${esc(p.ogTitle || p.title.replace(/ \| Rise Not Fall$/, ""))}">
<meta property="og:description" content="${esc(p.ogDescription || p.description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${ogImage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(p.ogImageAlt || BRAND)}">
<meta property="og:locale" content="en_US">
<meta name="twitter:card" content="summary_large_image">
<link rel="preload" href="/fonts/archivo-latin-900-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/site.css?v=${ctx.v["site.css"]}">
<script type="application/ld+json">${JSON.stringify(graph)}</script>
${(p.scripts || []).includes("quiz.js") ? QUIZ_PENDING : ""}${p.head || ""}</head>
<body${bodyAttrs}>
<a class="skip" href="#main">Skip to content</a>
<header class="site-head">
  <div class="wrap">
    <a class="logo" href="/"><img src="/assets/logo.svg?v=${ctx.v["logo.svg"]}" width="274" height="30" alt="Rise Not Fall, home"></a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu"><svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="bars" d="M3 6h18M3 12h18M3 18h18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path class="cross" d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button>
    <nav class="main-nav" id="main-nav" aria-label="Main">${NAV.map(([h, t, only]) => `<a href="${h}"${current(h)}${only ? ` class="${only}-only"` : ""}>${t}</a>`).join("")}</nav>
  </div>
</header>
<main id="main">
${p.body.trim()}
</main>
<footer class="site-foot">
  <div class="wrap">
    <nav aria-label="Footer"><ul class="foot-nav">${FOOT_NAV.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul></nav>
    <p class="urgent"><strong>Need help now?</strong> If you have chest pain, an erection lasting more than 4 hours, or sudden loss of vision or hearing, call 911 or get urgent care.</p>
    <p>General information, not medical advice. Prescription treatment requires a licensed clinician’s approval. We don’t diagnose or treat anyone.</p>
    <p>We earn a commission from some providers we link to. It never decides our rankings. Read our <a href="/affiliate-disclosure">affiliate disclosure</a>.</p>
    <p>Rise Not Fall is run by ${COMPANY.name}, ${COMPANY.city}, Wyoming. Contact: <a href="mailto:${COMPANY.email}">${COMPANY.email}</a>. For US residents. © 2026 ${COMPANY.name}.</p>
  </div>
</footer>
${scripts}
</body>
</html>
`;
}

// ---------- reusable blocks ----------
export function sourcesList(sources, heading = "Sources") {
  return `<h2>${heading}</h2>
<ol class="sources">
${sources.map((s) => `<li><a href="${esc(s.url)}" target="_blank" rel="noopener">${esc(s.title)}</a>${s.note ? ` ${esc(s.note)}` : ""}</li>`).join("\n")}
</ol>`;
}

export const money = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
export const range = (r) => (!r ? "Not published" : r.high == null ? `From ${money(r.low)}` : r.low === r.high ? `~${money(r.low)}` : `${money(r.low)}–${money(r.high)}`);

export const FORMAT_LABEL = { tablet: "Tablet you swallow", chewable: "Chewable", sublingual: "Dissolves under the tongue", odt: "Melts in the mouth" };
// Product "fda" values: "fda-generic" (FDA-approved generic), "fda-brand" (brand name, FDA-approved), "compounded".
export const FDA_KINDS = ["fda-generic", "fda-brand", "compounded"];
export const fdaBadge = (fda) =>
  fda === "fda-generic"
    ? `<span class="badge fda">FDA-approved generic</span>`
    : fda === "fda-brand"
      ? `<span class="badge brand">Brand name · FDA-approved</span>`
      : `<span class="badge comp">Compounded · not FDA-approved</span>`;
// Table cell: does this service sell any FDA-approved product?
export const fdaCell = (p) =>
  p.products.some((x) => x.fda === "fda-generic")
    ? `<span class="badge fda">Yes, generic tablets</span>`
    : p.products.some((x) => x.fda === "fda-brand")
      ? `<span class="badge brand">Yes, brand name</span>`
      : `<span class="badge comp">Compounded only</span>`;
// "five", "six"... for counts in copy; digits from 13 up.
export const countWord = (n) => ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"][n] ?? String(n);

// A static provider match card used on quiz result pages.
// m: { provider, product, why: [..], placement }
export function matchCard(m, i, { quiz, result, checked }) {
  const pr = m.providerData;
  const prod = pr.products.find((x) => x.id === m.product);
  const go = `/go/${pr.id}?q=${quiz}&r=${result}&p=result-${i + 1}`;
  const label = i === 0 ? `<span class="badge rank">#1 pick for you</span>` : `<span class="badge rank">Match #${i + 1}</span>`;
  return `<article class="card match${i === 0 ? " feature" : ""}">
  <div class="top">${label}<span class="tag">Sponsored</span></div>
  <h3>${esc(pr.name)}</h3>
  <p class="product">${esc(prod.name)} · ${esc(FORMAT_LABEL[prod.format])}</p>
  <div>${fdaBadge(prod.fda)}</div>
  ${prod.offLabel ? `<p class="checked">${esc(prod.offLabel)}</p>` : ""}
  <ul class="why">${m.why.map((w) => `<li>${w}</li>`).join("")}</ul>
  ${prod.priceText ? `<p class="price">${esc(prod.priceText)}</p>` : `<p class="price">Per dose: <strong>${range(prod.perDose || pr.perDose)}</strong>${"monthly" in prod && !prod.monthly ? "" : ` · Per month: <strong>${range(prod.monthly || pr.monthly)}</strong>`}</p>`}
  <p class="checked">Price ranges checked ${niceDate(checked)}. Final price is set by ${esc(pr.name)}.</p>
  <a class="btn ${i === 0 ? "btn-blue" : "btn-line"} btn-block" href="${esc(go)}" rel="sponsored nofollow">See ${esc(pr.name)} ${ARROW}</a>
</article>`;
}
