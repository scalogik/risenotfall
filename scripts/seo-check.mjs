#!/usr/bin/env node
// SEO gate for Rise Not Fall. No dependencies.
// Runs before every Cloudflare deploy (wrangler.jsonc build.command) and should be
// run locally before every push:  node scripts/seo-check.mjs
// Exit code 1 on any ERROR. WARNings are printed but do not block.

import { readFileSync, existsSync, readdirSync, statSync } from "node:fs";
import { join, relative, dirname, posix } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const cfg = JSON.parse(readFileSync(join(ROOT, "seo.config.json"), "utf8"));
const PUB = join(ROOT, cfg.publicDir);
const SITE = cfg.siteUrl.replace(/\/$/, "");
const PRELAUNCH = cfg.prelaunch === true;

const errors = [];
const warns = [];
const err = (f, m) => errors.push(`${f}: ${m}`);
const warn = (f, m) => warns.push(`${f}: ${m}`);

// ---------- helpers ----------
function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}
const files = walk(PUB);
const rel = (p) => relative(PUB, p).split("\\").join("/");
const htmlFiles = files.filter((f) => f.endsWith(".html"));

const stripComments = (h) => h.replace(/<!--[\s\S]*?-->/g, "");
const stripScripts = (h) => h.replace(/<script\b[\s\S]*?<\/script>/gi, "").replace(/<style\b[\s\S]*?<\/style>/gi, "");
const text = (h) => h.replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ").replace(/\s+/g, " ").trim();
function attrs(tag) {
  const out = {};
  for (const m of tag.matchAll(/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*("([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)) {
    out[m[1].toLowerCase()] = m[3] ?? m[4] ?? m[5] ?? "";
  }
  return out;
}
const tags = (h, name) => [...h.matchAll(new RegExp(`<${name}\\b[^>]*>`, "gi"))].map((m) => attrs(m[0].slice(name.length + 1)));
const meta = (h, key, val) => tags(h, "meta").find((a) => (a[key] || "").toLowerCase() === val.toLowerCase());

// URL path a file is served at (index.html -> directory path, x.html -> /x)
function servedPath(file) {
  let r = "/" + rel(file);
  if (r.endsWith("/index.html")) return r.slice(0, -"index.html".length);
  return r.replace(/\.html$/, "");
}
// Does an internal path resolve to a file in public/?
function resolves(path) {
  const clean = decodeURIComponent(path.split("#")[0].split("?")[0]);
  if (clean === "" ) return true;
  const p = join(PUB, clean);
  if (existsSync(p) && statSync(p).isFile()) return true;
  if (existsSync(join(p, "index.html"))) return true;
  if (existsSync(p + ".html")) return true;
  return false;
}

// Affiliate redirects (/go/<provider>) are handled by the Worker, not by a file in public/.
// A /go/ link is valid when the provider exists in data/providers.json and the link is marked sponsored.
const providersPath = join(PUB, "data/providers.json");
const providerIds = existsSync(providersPath)
  ? JSON.parse(readFileSync(providersPath, "utf8")).providers.map((p) => p.id)
  : [];
const decodeEntities = (s) => s.replace(/&amp;/g, "&").replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const titles = new Map();
const descs = new Map();
const indexable = [];

// ---------- per-page checks ----------
for (const file of htmlFiles) {
  const f = rel(file);
  const raw = readFileSync(file, "utf8");
  const html = stripComments(raw);
  const body = stripScripts(html);
  const is404 = /(^|\/)404\.html$/.test(f);

  if (!/^<!DOCTYPE html>/i.test(raw.trimStart())) err(f, "missing <!DOCTYPE html> as first line");
  const htmlTag = tags(html, "html")[0] || {};
  if (!htmlTag.lang) err(f, "<html> has no lang attribute");
  if (!tags(html, "meta").some((a) => "charset" in a)) err(f, "missing <meta charset>");
  if (!meta(html, "name", "viewport")) err(f, "missing viewport meta");

  const ids = [...html.matchAll(/\sid\s*=\s*["']([^"']+)["']/gi)].map((m) => m[1]);
  const dupIds = ids.filter((v, i) => ids.indexOf(v) !== i);
  if (dupIds.length) err(f, `duplicate id(s): ${[...new Set(dupIds)].join(", ")}`);

  const titleM = html.match(/<title>([\s\S]*?)<\/title>/i);
  const title = titleM ? text(titleM[1]) : "";
  if (!title) err(f, "missing <title>");

  const robots = (meta(html, "name", "robots")?.content || "").toLowerCase();
  const noindex = robots.includes("noindex");

  if (!tags(html, "link").some((a) => /\bicon\b/i.test(a.rel || ""))) err(f, "no favicon <link rel=icon>");

  // images
  for (const img of tags(body, "img")) {
    if (!("alt" in img)) err(f, `<img src="${img.src}"> has no alt attribute (use alt="" if decorative)`);
    if (!img.width || !img.height) warn(f, `<img src="${img.src}"> missing width/height (layout shift)`);
    if (img.src && !/^(https?:|data:)/.test(img.src) && !resolves(img.src.startsWith("/") ? img.src : posix.join(posix.dirname(servedPath(file) + "x"), img.src)))
      err(f, `<img src="${img.src}"> file not found`);
  }

  // links
  for (const a of tags(body, "a")) {
    const href = a.href === undefined ? undefined : decodeEntities(a.href);
    if (href === undefined) continue;
    const go = href.match(/^\/go\/([^/?#]+)/);
    if (go) {
      if (!providerIds.includes(go[1])) err(f, `affiliate link ${href}: provider "${go[1]}" is not in data/providers.json`);
      if (!/\bsponsored\b/.test(a.rel || "") || !/\bnofollow\b/.test(a.rel || "")) err(f, `affiliate link ${href} needs rel="sponsored nofollow"`);
      if (!/Sponsored/.test(text(body))) err(f, `has affiliate links but no visible "Sponsored" label`);
      continue;
    }
    if (href === "#" || href === "") warn(f, `link with empty href="${href}" (placeholder?)`);
    else if (href.startsWith("#")) {
      if (!ids.includes(href.slice(1)) && href !== "#top") err(f, `anchor ${href} has no matching id`);
    } else if (/^https?:/i.test(href)) {
      if (a.target === "_blank" && !/noopener/.test(a.rel || "")) err(f, `external link ${href} with target=_blank lacks rel=noopener`);
    } else if (!/^(mailto:|tel:)/i.test(href)) {
      const path = href.startsWith("/") ? href : posix.join(posix.dirname(servedPath(file) + "x"), href);
      if (!resolves(path)) err(f, `internal link ${href} does not resolve to a file in ${cfg.publicDir}/`);
    }
  }
  // sponsored / affiliate links must be marked (in-page #anchor jump links are exempt: they never leave the page)
  for (const m of body.matchAll(/<tr\b[\s\S]*?<\/tr>|<article\b[\s\S]*?<\/article>|<div class="[^"]*\bcard\b[\s\S]*?<\/div>/gi)) {
    if (/Sponsored/.test(m[0])) {
      for (const a of tags(m[0], "a")) if (a.href && !a.href.startsWith("#") && !/sponsored/.test(a.rel || "")) err(f, `link ${a.href} sits in a Sponsored block but lacks rel="sponsored"`);
    }
  }

  // third-party render-blocking resources
  for (const l of tags(html, "link")) {
    if (/stylesheet/i.test(l.rel || "") && /^https?:/i.test(l.href || "")) warn(f, `third-party stylesheet ${l.href} (self-host for speed and privacy)`);
  }
  if (/fonts\.googleapis\.com|fonts\.gstatic\.com/.test(html)) warn(f, "Google Fonts in use: self-host fonts in /fonts instead");

  // JSON-LD
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)) {
    let data;
    try { data = JSON.parse(m[1]); } catch (e) { err(f, `JSON-LD does not parse: ${e.message}`); continue; }
    const s = JSON.stringify(data);
    if (!/schema\.org/.test(s)) err(f, "JSON-LD lacks @context https://schema.org");
    const nodes = [data, ...(data["@graph"] || [])];
    for (const n of nodes) {
      const t = [].concat(n["@type"] || []);
      if (t.includes("MedicalWebPage") && (!n.reviewedBy || !n.lastReviewed))
        err(f, "MedicalWebPage JSON-LD needs reviewedBy and lastReviewed (a real, named clinician)");
      if (t.includes("FAQPage")) warn(f, "FAQPage markup no longer produces rich results in Google (May 2026); keep only if the page is a real FAQ");
    }
  }

  // HTML weight
  const kb = Buffer.byteLength(raw) / 1024;
  if (kb > 150) warn(f, `HTML is ${kb.toFixed(0)} KB (keep pages lean)`);

  if (is404) {
    if (!noindex) err(f, "404 page must be noindex");
    continue;
  }

  // ---- indexable-page rules (every non-404 page) ----
  const path = servedPath(file);
  indexable.push({ f, path, noindex });

  if (PRELAUNCH) {
    if (!noindex) err(f, "prelaunch is on in seo.config.json, so every page needs <meta name=robots content=noindex>");
  } else if (noindex && !cfg.noindexAllowed?.includes(path)) {
    err(f, `page is noindex after launch; add ${path} to noindexAllowed in seo.config.json if intended`);
  }

  if (title.length < 25 || title.length > 60) err(f, `title is ${title.length} chars (must be 25-60): "${title}"`);
  if (!/ \| Rise Not Fall$/.test(title)) err(f, "title must end with \" | Rise Not Fall\"");
  if (titles.has(title)) err(f, `duplicate title with ${titles.get(title)}`);
  titles.set(title, f);

  const desc = meta(html, "name", "description")?.content || "";
  if (!desc) err(f, "missing meta description");
  else if (desc.length < 70 || desc.length > 160) err(f, `meta description is ${desc.length} chars (must be 70-160)`);
  if (desc && descs.has(desc)) err(f, `duplicate meta description with ${descs.get(desc)}`);
  descs.set(desc, f);

  const canon = tags(html, "link").find((a) => (a.rel || "").toLowerCase() === "canonical")?.href;
  const expected = SITE + path;
  if (!canon) err(f, "missing canonical link");
  else if (canon !== expected) err(f, `canonical is ${canon}, expected ${expected}`);

  const h1s = [...body.matchAll(/<h1\b/gi)].length;
  if (h1s !== 1) err(f, `has ${h1s} <h1> elements (need exactly 1)`);
  let last = 0;
  for (const m of body.matchAll(/<h([1-6])\b/gi)) {
    const lvl = +m[1];
    if (last && lvl > last + 1) err(f, `heading jumps from h${last} to h${lvl}`);
    last = lvl;
  }

  const words = text(body).split(" ").length;
  if (words < 250) warn(f, `only ~${words} words of visible text (thin content)`);

  for (const p of ["og:title", "og:description", "og:url", "og:image", "og:type", "og:site_name"]) {
    if (!meta(html, "property", p)?.content) err(f, `missing ${p}`);
  }
  const ogUrl = meta(html, "property", "og:url")?.content;
  if (ogUrl && ogUrl !== expected) err(f, `og:url is ${ogUrl}, expected ${expected}`);
  const ogImg = meta(html, "property", "og:image")?.content;
  if (ogImg) {
    if (!ogImg.startsWith(SITE + "/")) err(f, `og:image must be an absolute URL on ${SITE}`);
    else if (!resolves(ogImg.slice(SITE.length))) err(f, `og:image ${ogImg} file not found in ${cfg.publicDir}/`);
  }
  if (!meta(html, "name", "twitter:card")) err(f, "missing twitter:card");
  if (!/application\/ld\+json/.test(html)) warn(f, "no JSON-LD structured data");
}

// ---------- sitemap ----------
const smPath = join(PUB, "sitemap.xml");
if (!existsSync(smPath)) err("sitemap.xml", "missing");
else {
  const sm = readFileSync(smPath, "utf8");
  if (!/<urlset[^>]+sitemaps\.org\/schemas\/sitemap\/0\.9/.test(sm)) err("sitemap.xml", "missing sitemap 0.9 urlset namespace");
  const locs = [...sm.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g)].map((m) => m[1]);
  for (const loc of locs) {
    if (!loc.startsWith(SITE + "/")) { err("sitemap.xml", `${loc} is not on ${SITE}`); continue; }
    const page = indexable.find((p) => SITE + p.path === loc);
    if (!page) err("sitemap.xml", `${loc} has no matching page in ${cfg.publicDir}/`);
    else if (page.noindex && !PRELAUNCH) err("sitemap.xml", `${loc} is noindex and must not be in the sitemap`);
  }
  for (const p of indexable) {
    if (!(p.noindex && !PRELAUNCH) && !locs.includes(SITE + p.path)) err("sitemap.xml", `page ${p.path} (${p.f}) is missing from the sitemap`);
  }
  const lastmods = [...sm.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]);
  for (const d of lastmods) if (!/^\d{4}-\d{2}-\d{2}/.test(d)) err("sitemap.xml", `bad lastmod ${d}`);
}

// ---------- robots.txt ----------
const rbPath = join(PUB, "robots.txt");
if (!existsSync(rbPath)) err("robots.txt", "missing");
else {
  const rb = readFileSync(rbPath, "utf8").split("\n").map((l) => l.replace(/#.*/, "").trim()).filter(Boolean);
  const blocksAll = rb.some((l) => /^disallow:\s*\/\s*$/i.test(l));
  const sitemapLine = rb.find((l) => /^sitemap:/i.test(l));
  if (PRELAUNCH && !blocksAll) err("robots.txt", "prelaunch is on, so robots.txt must Disallow: /");
  if (!PRELAUNCH) {
    if (blocksAll) err("robots.txt", "site is launched but robots.txt blocks everything");
    if (!sitemapLine) err("robots.txt", "add Sitemap: " + SITE + "/sitemap.xml");
  }
  if (sitemapLine && sitemapLine.replace(/^sitemap:\s*/i, "") !== SITE + "/sitemap.xml") err("robots.txt", `Sitemap line should be ${SITE}/sitemap.xml`);
}

// ---------- assets ----------
for (const file of files) {
  const f = rel(file);
  const kb = statSync(file).size / 1024;
  if (/\.(png|jpe?g|gif)$/i.test(f) && kb > 200) warn(f, `${kb.toFixed(0)} KB image; compress or use WebP/AVIF`);
  if (/\.(webp|avif)$/i.test(f) && kb > 150) warn(f, `${kb.toFixed(0)} KB image; compress further`);
}
for (const must of ["favicon.svg", "apple-touch-icon.png", "site.webmanifest", "404.html"]) {
  if (!existsSync(join(PUB, must))) err(must, "missing");
}

// ---------- scripts ----------
// A syntax error in a shared script would break every quiz, so it blocks the deploy.
for (const file of files.filter((f) => f.endsWith(".js"))) {
  try { new Function(readFileSync(file, "utf8")); } catch (e) { err(rel(file), `JavaScript syntax error: ${e.message}`); }
}

// ---------- report ----------
const mode = PRELAUNCH ? "PRELAUNCH (noindex enforced)" : "LIVE (indexing enforced)";
console.log(`SEO check: ${htmlFiles.length} page(s), mode ${mode}`);
for (const w of warns) console.log("  WARN  " + w);
for (const e of errors) console.log("  ERROR " + e);
if (errors.length) {
  console.log(`\nFAILED with ${errors.length} error(s). Fix them before deploying.`);
  process.exit(1);
}
console.log(`\nPASSED${warns.length ? ` with ${warns.length} warning(s)` : ""}.`);
