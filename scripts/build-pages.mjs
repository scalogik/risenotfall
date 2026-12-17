#!/usr/bin/env node
// Writes the site's HTML pages into public/ from the sources in site/ and public/data/providers.json.
// No dependencies. This is a local tool, not a deploy step: run it after editing a source,
// commit the generated HTML with the source, then run the SEO check.
//
//   node scripts/build-pages.mjs          write pages
//   node scripts/build-pages.mjs --check  exit 1 if any generated page is out of date
//
// Also writes public/sitemap.xml (lastmod = the page's `updated`, else DEFAULT_UPDATED in site/layout.mjs).
// Page sources: site/pages/*.mjs (each exports pages(ctx) returning page objects).
// Shared shell: site/layout.mjs. Quizzes: site/quizzes/*.json.

import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { createHash } from "node:crypto";
import { render, SITE, DEFAULT_UPDATED, FORMAT_LABEL, FDA_KINDS } from "../site/layout.mjs";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const PUB = join(ROOT, "public");
const check = process.argv.includes("--check");

const cfg = JSON.parse(readFileSync(join(ROOT, "seo.config.json"), "utf8"));
const providers = JSON.parse(readFileSync(join(PUB, "data/providers.json"), "utf8"));
const quizzes = Object.fromEntries(
  readdirSync(join(ROOT, "site/quizzes"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => {
      const q = JSON.parse(readFileSync(join(ROOT, "site/quizzes", f), "utf8"));
      return [q.id, q];
    }),
);
// Cache-busting versions for /assets files (they are served with a long cache lifetime).
const v = Object.fromEntries(
  ["site.css", "hub.js", "site.js", "quiz.js", "cost.js", "logo.svg"].map((f) => [f, createHash("sha256").update(readFileSync(join(PUB, "assets", f))).digest("hex").slice(0, 10)]),
);
// Catches mistakes in providers.json before they reach a page (the build, and so the deploy, stops).
{
  const bad = (m) => { throw new Error(`public/data/providers.json: ${m}`); };
  const ids = new Set();
  const range = (r, where, { nullable = true } = {}) => {
    if (r == null) { if (!nullable) bad(`${where} is required`); return; }
    if (!(typeof r.low === "number" && r.low > 0)) bad(`${where}.low must be a positive number`);
    if (r.high != null && !(r.high >= r.low)) bad(`${where}.high must be null or at least low`);
  };
  for (const p of providers.providers) {
    const w = `provider "${p.id}"`;
    if (!/^[a-z0-9-]+$/.test(p.id || "")) bad(`${w}: id must be lowercase letters, digits and hyphens`);
    if (ids.has(p.id)) bad(`${w}: duplicate id`);
    ids.add(p.id);
    for (const k of ["name", "site", "summary", "bestFor"]) if (!p[k]) bad(`${w}: missing "${k}"`);
    if (!/^https:\/\//.test(p.site)) bad(`${w}: site must be an https URL`);
    range(p.monthly, `${w} monthly`, { nullable: false });
    range(p.perDose, `${w} perDose`);
    if (![0, 1, 2].includes(p.ongoingCare?.level)) bad(`${w}: ongoingCare.level must be 0, 1 or 2`);
    if (typeof p.pe?.offered !== "boolean") bad(`${w}: pe.offered must be true or false`);
    if (!(p.pros?.length >= 2 && p.cons?.length >= 2)) bad(`${w}: needs at least 2 pros and 2 cons`);
    if (!(p.sources?.length >= 2) || p.sources.some((x) => !x.title || !/^https:\/\//.test(x.url))) bad(`${w}: needs at least 2 sources with a title and https url`);
    if (!p.products?.length) bad(`${w}: needs at least one product`);
    for (const x of p.products) {
      const wx = `${w} product "${x.id}"`;
      if (!x.id || !x.name || !Array.isArray(x.actives) || !x.actives.length) bad(`${wx}: needs id, name and actives`);
      if (!FORMAT_LABEL[x.format]) bad(`${wx}: format must be one of ${Object.keys(FORMAT_LABEL).join(", ")}`);
      if (!FDA_KINDS.includes(x.fda)) bad(`${wx}: fda must be one of ${FDA_KINDS.join(", ")}`);
      if (!Array.isArray(x.dosing) || !x.dosing.length || x.dosing.some((d) => !["as-needed", "daily"].includes(d))) bad(`${wx}: dosing must list "as-needed" and/or "daily"`);
      if (x.fda === "compounded" && /\b(generic|FDA-approved)\b/i.test(x.name)) bad(`${wx}: a compounded product's name must not say generic or FDA-approved`);
      range(x.perDose, `${wx} perDose`);
      if ("monthly" in x) range(x.monthly, `${wx} monthly`);
    }
  }
}

const ctx = { prelaunch: cfg.prelaunch === true, providers, quizzes, v, provider: (id) => providers.providers.find((p) => p.id === id) };

// Embeds JSON safely inside a <script> element.
ctx.jsonScript = (id, data) => `<script type="application/json" id="${id}">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

const pageDir = join(ROOT, "site/pages");
let pages = [];
for (const f of readdirSync(pageDir).filter((f) => f.endsWith(".mjs")).sort()) {
  const mod = await import(pathToFileURL(join(pageDir, f)).href);
  for (const p of mod.pages(ctx)) pages.push({ source: `site/pages/${f}`, ...p });
}

// path "/" -> index.html, "/compare" -> compare.html, "/quiz/x/y" -> quiz/x/y.html
const fileFor = (path) => (path === "/" ? "index.html" : path.slice(1) + ".html");
const seen = new Set();
let stale = 0;
for (const p of pages) {
  if (seen.has(p.path)) throw new Error(`duplicate page path ${p.path}`);
  seen.add(p.path);
  const out = join(PUB, fileFor(p.path));
  const html = render(p, ctx);
  if (check) {
    if (!existsSync(out) || readFileSync(out, "utf8") !== html) { console.log(`out of date: ${fileFor(p.path)}`); stale++; }
    continue;
  }
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, html);
}
// src/provider-sites.js: each provider's site, so /go/<id> works for a new provider before it has an affiliate link.
{
  const f = join(ROOT, "src/provider-sites.js");
  const sites = Object.fromEntries(providers.providers.map((p) => [p.id, p.site]));
  const next = `// Generated by scripts/build-pages.mjs from public/data/providers.json. Do not edit.\n// The /go/ redirect uses these when a provider has no entry in src/affiliates.js.\nexport const PROVIDER_SITES = ${JSON.stringify(sites, null, 2)};\n`;
  if (check) { if (!existsSync(f) || readFileSync(f, "utf8") !== next) { console.log("out of date: src/provider-sites.js"); stale++; } }
  else writeFileSync(f, next);
}
// 404.html is hand-written; keep its stylesheet and script links on the current version.
{
  const f = join(PUB, "404.html");
  const html = readFileSync(f, "utf8");
  const next = html
    .replace(/\/assets\/site\.css(\?v=[0-9a-f]*)?"/, `/assets/site.css?v=${v["site.css"]}"`)
    .replace(/\/assets\/site\.js(\?v=[0-9a-f]*)?"/, `/assets/site.js?v=${v["site.js"]}"`)
    .replace(/\/assets\/logo\.svg(\?v=[0-9a-f]*)?"/, `/assets/logo.svg?v=${v["logo.svg"]}"`);
  if (check && next !== html) { console.log("out of date: 404.html"); stale++; }
  else if (!check) writeFileSync(f, next);
}

// Sitemap: every generated page plus its lastmod.
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((p) => `  <url>\n    <loc>${SITE}${p.path}</loc>\n    <lastmod>${p.updated || DEFAULT_UPDATED}</lastmod>\n  </url>`).join("\n")}
</urlset>
`;
const smOut = join(PUB, "sitemap.xml");
if (check) {
  if (!existsSync(smOut) || readFileSync(smOut, "utf8") !== sitemap) { console.log("out of date: sitemap.xml"); stale++; }
} else writeFileSync(smOut, sitemap);

if (check) {
  if (stale) { console.log(`\n${stale} page(s) out of date. Run: node scripts/build-pages.mjs`); process.exit(1); }
  console.log(`All ${pages.length} generated pages are up to date.`);
} else {
  console.log(`Wrote ${pages.length} pages:\n` + pages.map((p) => `  ${p.path}`).join("\n"));
}
