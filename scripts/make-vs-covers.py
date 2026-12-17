#!/usr/bin/env python3
"""Cover images for the head-to-head pages in site/vs/ and the provider reviews in site/reviews/,
and share images for the /cost price pages.

For every page it writes:
  public/og/<slug>.png            1200x630, the share image (og:image, JSON-LD image)
  public/img/covers/<slug>.webp   1200x630, the cover shown on the page
(Reviews use the slug review-<provider-id>.)

The design is fixed and built from page data only (provider names and the page's year),
with the real logo from public/assets/logo.svg on the header's black, so every cover matches.

Usage (from the repo root):
  python3 scripts/make-vs-covers.py          # make covers that are missing
  python3 scripts/make-vs-covers.py --all    # remake every cover (after a design change)
  python3 scripts/make-vs-covers.py <slug>   # remake one cover (e.g. after a page's year changes)

The /cost pages (site/pages/cost.mjs) get a share image only, public/og/<slug>.png, listed in COST below.

Needs Python 3 with Pillow and Playwright, plus Chrome or Chromium. This is a local
tool only: the covers are committed, and nothing here runs on deploy.
"""
import json, os, re, shutil, subprocess, sys
from io import BytesIO
from PIL import Image
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
OG_DIR = os.path.join(PUB, "og")
COVER_DIR = os.path.join(PUB, "img", "covers")
W, H = 1200, 630

# Page data straight from the page files, so names always match providers.json.
NODE = r"""
import { readdirSync, readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
const root = process.argv[1];
const prov = JSON.parse(readFileSync(root + "/public/data/providers.json", "utf8"));
const list = prov.providers || prov;
const out = [];
for (const f of readdirSync(root + "/site/vs").filter((f) => f.endsWith(".mjs")).sort()) {
  const v = (await import(pathToFileURL(root + "/site/vs/" + f).href)).default;
  out.push({ slug: v.slug, year: v.updated.slice(0, 4), names: v.slug.split("-vs-").map((id) => list.find((p) => p.id === id)?.name ?? id) });  // same order as the slug and h1
}
// Provider reviews (site/reviews/<provider-id>.mjs): cover "<Name> review".
for (const f of readdirSync(root + "/site/reviews").filter((f) => f.endsWith(".mjs")).sort()) {
  const r = (await import(pathToFileURL(root + "/site/reviews/" + f).href)).default;
  const name = list.find((p) => p.id === r.provider)?.name ?? r.provider;
  out.push({ slug: "review-" + r.provider, year: r.updated.slice(0, 4), names: [name, "review"], layouts: [[[0, 1]], [[0], [1]]], accent: [1],
    chip: "Review · " + r.updated.slice(0, 4), sub: "Price, products, FDA status and who it suits." });
}
console.log(JSON.stringify(out));
"""


# Share images for the /cost price pages: headline words, layouts to try (lines of word indexes), lime words.
def cost_pages():
    year = json.load(open(os.path.join(ROOT, "site", "cost", "prices.json")))["checked"][:4]
    sub = "Pharmacy vs online, per dose and per month."
    one_or_two = [[[0, 1]], [[0], [1]]]
    return [
        {"slug": "cost", "names": ["ED medication", "cost"], "layouts": one_or_two, "accent": [1], "chip": f"Cost calculator · {year}", "sub": "What each option costs a month, cheapest first.", "og_only": True},
        {"slug": "cost-viagra", "names": ["Viagra", "cost"], "layouts": one_or_two, "accent": [1], "chip": f"Prices · {year}", "sub": sub, "og_only": True},
        {"slug": "cost-sildenafil", "names": ["Sildenafil", "cost"], "layouts": one_or_two, "accent": [1], "chip": f"Prices · {year}", "sub": sub, "og_only": True},
        {"slug": "cost-cialis", "names": ["Cialis", "cost"], "layouts": one_or_two, "accent": [1], "chip": f"Prices · {year}", "sub": sub, "og_only": True},
        {"slug": "cost-tadalafil", "names": ["Tadalafil", "cost"], "layouts": one_or_two, "accent": [1], "chip": f"Prices · {year}", "sub": sub, "og_only": True},
    ]


def pages():
    r = subprocess.run(["node", "--input-type=module", "-e", NODE, ROOT], capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def site_logo():
    """The site logo exactly as in the header (white words, NOT in lime): covers use the same black background."""
    svg = open(os.path.join(PUB, "assets", "logo.svg")).read()
    return re.sub(r"<svg ", '<svg class="logo" ', svg, count=1)


def html(page, logo):
    fonts = "file://" + os.path.join(PUB, "fonts")
    names = json.dumps(page["names"])
    layouts = json.dumps(page.get("layouts"))
    accent = json.dumps(page.get("accent", []))
    chip = page.get("chip", f"Compared · {page.get('year', '')}")
    sub = page.get("sub", "Price, formats and FDA status. Which fits you?")
    return f"""<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{{font-family:Archivo;font-weight:900;src:url({fonts}/archivo-latin-900-normal.woff2)}}
@font-face{{font-family:Inter;font-weight:400;src:url({fonts}/inter-latin-400-normal.woff2)}}
@font-face{{font-family:Inter;font-weight:600;src:url({fonts}/inter-latin-600-normal.woff2)}}
*{{box-sizing:border-box}}
html,body{{margin:0;width:{W}px;height:{H}px;overflow:hidden}}
body{{background:#111111;color:#FFFFFF;font-family:Inter;padding:64px 72px;display:flex;flex-direction:column}}
.top{{display:flex;justify-content:space-between;align-items:center}}
.logo{{height:40px;width:auto;display:block}}
.url{{font-weight:600;font-size:24px;border:3px solid #FFFFFF;border-radius:999px;padding:8px 22px}}
.main{{flex:1;margin-top:24px;display:flex;flex-direction:column;justify-content:center}}
.chip{{align-self:flex-start;background:#D4F25A;color:#111111;font-weight:600;font-size:26px;padding:10px 24px;border-radius:999px;margin-bottom:26px}}
h1{{font-family:Archivo;font-weight:900;text-transform:uppercase;margin:0;line-height:.98;letter-spacing:-.005em}}
h1 .vs{{color:#D4F25A}}
.sub{{font-size:30px;color:#D9D9D9;margin:22px 0 0}}
</style></head><body>
<div class="top">{logo}<span class="url">risenotfall.com</span></div>
<div class="main">
  <span class="chip">{chip}</span>
  <h1 id="h"></h1>
  <p class="sub">{sub}</p>
</div>
<script>
(async () => {{
await Promise.all(["900 100px Archivo", "400 30px Inter", "600 26px Inter"].map((f) => document.fonts.load(f)));
const names = {names}, MAXW = {W - 144}, MAX = 124, MIN = 60;
// Ways to break the names into lines: "A vs B" on one line, or split before the last name, etc.
const L = (...parts) => parts;
const layouts = {layouts}, accent = {accent};
const options = layouts ? layouts : names.length === 2
  ? [[L(0, "vs", 1)], [L(0, "vs"), L(1)]]
  : [[L(0, "vs", 1), L("vs", 2)], [L(0, "vs"), L(1, "vs", 2)], [L(0, "vs", 1, "vs", 2)], [L(0, "vs"), L(1, "vs"), L(2)]];
const h = document.getElementById("h");
const render = (opt) => opt.map((line) => line.map((t) => t === "vs" ? '<span class="vs">vs</span>' : accent.includes(t) ? '<span class="vs">' + names[t] + '</span>' : names[t]).join(" ")).join("<br>");
const widest = (opt, size) => {{
  h.style.fontSize = size + "px"; h.innerHTML = render(opt);
  h.style.width = "max-content"; h.style.whiteSpace = "nowrap";
  const w = h.getBoundingClientRect().width;
  h.style.width = ""; h.style.whiteSpace = "";
  return w;
}};
// The layout that allows the biggest type (three lines are capped lower so they fit the height); on a tie, fewer lines.
const cap = (opt) => opt.length === 3 ? 88 : MAX;
const fits = options.map((opt) => ({{ opt, size: Math.min(cap(opt), Math.floor(100 * MAXW / widest(opt, 100))) }}));
const best = fits.sort((a, b) => b.size - a.size || a.opt.length - b.opt.length)[0];
h.style.fontSize = Math.max(best.size, MIN) + "px";
h.innerHTML = render(best.opt);
h.style.whiteSpace = "nowrap";
document.body.dataset.ready = "1";
}})();
</script></body></html>"""


def chrome():
    for c in ("google-chrome", "chromium", "chromium-browser"):
        p = shutil.which(c)
        if p:
            return p
    return None  # fall back to Playwright's own browser


def main():
    args = sys.argv[1:]
    redo_all = "--all" in args
    only = [a for a in args if not a.startswith("--")]
    os.makedirs(OG_DIR, exist_ok=True)
    os.makedirs(COVER_DIR, exist_ok=True)
    todo = []
    for p in pages() + cost_pages():
        png, webp = os.path.join(OG_DIR, p["slug"] + ".png"), os.path.join(COVER_DIR, p["slug"] + ".webp")
        if (only and p["slug"] in only) or (not only and (redo_all or not (os.path.exists(png) and (p.get("og_only") or os.path.exists(webp))))):
            todo.append((p, png, webp))
    if not todo:
        print("All covers exist. Use --all to remake them.")
        return
    logo = site_logo()
    with sync_playwright() as pw:
        exe = chrome()
        br = pw.chromium.launch(executable_path=exe, args=["--force-color-profile=srgb", "--allow-file-access-from-files"]) if exe else pw.chromium.launch()
        page = br.new_page(viewport={"width": W, "height": H}, device_scale_factor=1)
        tmp = os.path.join(ROOT, ".cover-tmp.html")
        try:
            for p, png, webp in todo:
                open(tmp, "w").write(html(p, logo))
                page.goto("file://" + tmp)
                page.wait_for_selector("body[data-ready]")
                page.evaluate("document.fonts.ready")
                im = Image.open(BytesIO(page.screenshot(clip={"x": 0, "y": 0, "width": W, "height": H}))).convert("RGB")
                im.save(png)
                if not p.get("og_only"):
                    im.save(webp, "WEBP", quality=88, method=6)
                print(f"{p['slug']}: og {os.path.getsize(png) // 1024} KB" + ("" if p.get("og_only") else f", cover {os.path.getsize(webp) // 1024} KB"))
        finally:
            if os.path.exists(tmp):
                os.remove(tmp)
            br.close()


if __name__ == "__main__":
    main()
