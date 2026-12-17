"""Text-slide carousels (TikTok photo mode, Instagram carousel) from a JSON list. No AI imagery, so no AI label needed.

Usage: python3 make_slides.py CAROUSELS.json OUT_DIR [ID ...]
JSON: [{"id": "C01 ED habits",
        "cover": {"lines": ["6 everyday habits", "*linked to ED*"], "sub": "..."},
        "items": [{"title": "Smoking", "quip": "optional funny line", "body": "...", "tag": "optional chip", "label": "optional, default 01"}],
        "end": {"title": "...", "sub": "...", "pills": [...], "list": [...], "cta_tiktok": "...", "cta_instagram": "...", "note": "..."}}]
Writes OUT_DIR/<id>/tiktok/01.png ... (1080x1920) and OUT_DIR/<id>/instagram/01.png ... (1080x1350).
`*text*` in a cover line gets the lime highlight box.
"""
import json, os, sys
from PIL import Image, ImageDraw, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
FONT_DIR = os.environ.get("RNF_FONTS", os.path.join(HERE, "..", "fonts"))
INK, WHITE, LIME, BLUE, PAPER = (17, 17, 17), (255, 255, 255), (212, 242, 90), (43, 75, 255), (247, 246, 240)
W = 1080
SIZES = {"tiktok": (1920, 230, 1480), "instagram": (1350, 110, 1230)}  # height, safe top, safe bottom (TikTok UI covers the bottom)


def font(name, size): return ImageFont.truetype(os.path.join(FONT_DIR, name), size)
def archivo(w, size): return font(f"Archivo-{w}.ttf", size)
def inter(size): return font("Inter-700.ttf", size)


def wrap(d, text, f, maxw):
    lines, cur = [], ""
    for word in text.split(" "):  # a no-break space (U+00A0) keeps two words together
        t = (cur + " " + word).strip()
        if d.textlength(t, font=f) <= maxw or not cur: cur = t
        else: lines.append(cur); cur = word
    if cur: lines.append(cur)
    return lines


def foot_y(h): return h - (440 if h == 1920 else 80)


SHOW_URL = True  # set per carousel with "show_url": false


def footer(d, h, idx, total, dark):
    f = inter(30); c = (190, 190, 190) if dark else (150, 150, 150); y = foot_y(h)
    if SHOW_URL: d.text((80, y), "risenotfall.com", font=f, fill=c)
    t = f"{idx}/{total}"; d.text((W - 80 - d.textlength(t, font=f), y), t, font=f, fill=c)


def check(d, x, y, s, col):
    w_ = max(6, int(s * 0.16))
    d.line([(x, y + s * 0.5), (x + s * 0.38, y + s * 0.85)], fill=col, width=w_); d.line([(x + s * 0.38, y + s * 0.85), (x + s, y + s * 0.1)], fill=col, width=w_)


def cover(c, h, top, bot, total):
    im = Image.new("RGB", (W, h), INK); d = ImageDraw.Draw(im)
    size = c.get("size", 104); f = archivo(900, size); rows = []
    for line in c["lines"]:
        hi = line.startswith("*") and line.endswith("*"); txt = line.strip("*")
        for l in wrap(d, txt, f, W - 200): rows.append((l, hi))
    sub = wrap(d, c.get("sub", ""), inter(48), W - 170) if c.get("sub") else []
    lh = int(size * 1.33); block = len(rows) * lh + (60 + len(sub) * 64 if sub else 0)
    y = top + (bot - top - block) // 2 - 60
    for l, hi in rows:
        tw = d.textlength(l, font=f)
        if hi: d.rounded_rectangle([80 - 18, y - 6, 80 + tw + 18, y + int(size * 1.2)], radius=16, fill=LIME)
        d.text((80, y), l, font=f, fill=INK if hi else WHITE); y += lh
    y += 60
    for l in sub: d.text((80, y), l, font=inter(48), fill=(205, 205, 205)); y += 64
    fy = foot_y(h) - 90; fsw = inter(48)
    d.text((80, fy), "Swipe", font=fsw, fill=LIME); ax = 80 + d.textlength("Swipe", font=fsw) + 22; ay = fy + 30
    d.line([(ax, ay), (ax + 46, ay)], fill=LIME, width=7); d.polygon([(ax + 40, ay - 16), (ax + 62, ay), (ax + 40, ay + 16)], fill=LIME)
    footer(d, h, 1, total, True); return im


def tags(it):
    t = it.get("tag"); return [] if not t else (t if isinstance(t, list) else [t])


def item_layout(d, it, k):
    fonts = (archivo(900, int(150 * k)), archivo(900, int(84 * k)), archivo(800, int(50 * k)), inter(int(52 * k)), archivo(800, int(40 * k)))
    fn, ft, fq, fb, ftag = fonts
    title = wrap(d, it["title"], ft, W - 220); quip = wrap(d, it.get("quip", ""), fq, W - 180) if it.get("quip") else []
    body = wrap(d, it["body"], fb, W - 180)
    hs = (int(112 * k), int(66 * k), int(76 * k))
    block = int(180 * k) + len(title) * hs[0] + (24 + len(quip) * hs[1] if quip else 0) + 36 + len(body) * hs[2] + len(tags(it)) * int(88 * k) + (int(22 * k) if tags(it) else 0)
    return fonts, (title, quip, body), hs, block


def item(it, n, h, top, bot, idx, total, k=1.0):
    im = Image.new("RGB", (W, h), PAPER); d = ImageDraw.Draw(im)
    d.rounded_rectangle([40, top - 70, W - 40, bot + 40], radius=48, outline=INK, width=5)
    while True:  # shrink until the slide fits its safe area
        fonts, texts, hs, block = item_layout(d, it, k)
        if block <= bot - top or k <= 0.7: break
        k -= 0.04
    fn, ft, fq, fb, ftag = fonts; title, quip, body = texts; th, qh, bh = hs
    y = top + max(0, (bot - top - block) // 2) - 20
    d.text((80, y), it.get("label", f"{n:02d}"), font=fn, fill=BLUE); y += int(180 * k)
    for l in title:
        tw = d.textlength(l, font=ft)
        d.rounded_rectangle([80 - 14, y + 2, 80 + tw + 14, y + th - 8], radius=14, fill=LIME)
        d.text((80, y), l, font=ft, fill=INK); y += th
    if quip:
        y += 24
        for l in quip: d.text((80, y), l, font=fq, fill=BLUE); y += qh
    y += 36
    for l in body: d.text((80, y), l, font=fb, fill=INK); y += bh
    if tags(it): y += int(22 * k)
    for tg in tags(it):
        y += int(18 * k); tw = d.textlength(tg, font=ftag); ph = int(70 * k)
        d.rounded_rectangle([80, y, 80 + tw + 56, y + ph], radius=ph // 2, fill=INK)
        d.text((108, y + (ph - ftag.size) // 2 - 4), tg, font=ftag, fill=LIME); y += ph
    footer(d, h, idx, total, False); return im


def end(e, h, top, bot, total):
    im = Image.new("RGB", (W, h), LIME); d = ImageDraw.Draw(im)
    small = h < 1500; room = foot_y(h) - 40 - top; sc = 1.0
    while True:  # shrink until everything sits above the footer
        S = lambda a, b: max(20, int((a if small else b) * sc))
        ft, fs, fp, fl, fc, fn = archivo(900, S(96, 112)), inter(S(44, 50)), archivo(900, S(40, 46)), inter(S(42, 48)), archivo(900, S(50, 56)), inter(S(30, 32))
        title = wrap(d, e["title"], ft, W - 160); sub = wrap(d, e.get("sub", ""), fs, W - 160) if e.get("sub") else []
        note = wrap(d, e.get("note", ""), fn, W - 160) if e.get("note") else []
        items = [wrap(d, x, fl, W - 270) for x in e.get("list", [])]
        lt, ls, ll, lp = int(ft.size * 1.15), int(fs.size * 1.35), int(fl.size * 1.32), S(86, 96)
        pills = e.get("pills", []); prow = 1 if sum(d.textlength(x, font=fp) + 60 for x in pills) + 14 * max(0, len(pills) - 1) <= W - 110 else 2
        block = (len(title) * lt + (20 + len(sub) * ls if sub else 0) + (40 + lp * prow if e.get("pills") else 0)
                 + (40 + sum(len(x) * ll + 22 for x in items) if items else 0) + 40 + 100 + (40 + len(note) * 42 if note else 0))
        if block <= room or sc <= 0.7: break
        sc -= 0.04
    y = top + max(0, (room - block) // 2) - 10
    for l in title: d.text(((W - d.textlength(l, font=ft)) / 2, y), l, font=ft, fill=INK); y += lt
    if sub:
        y += 20
        for l in sub: d.text(((W - d.textlength(l, font=fs)) / 2, y), l, font=fs, fill=INK); y += ls
    if pills:
        y += 40; pads = 30; gap = 14; half = (len(pills) + 1) // 2
        rows = [pills] if prow == 1 else [pills[:half], pills[half:]]
        for row in rows:
            ws = [d.textlength(x, font=fp) + 2 * pads for x in row]; x = (W - sum(ws) - gap * (len(ws) - 1)) / 2
            for pl, w_ in zip(row, ws):
                d.rounded_rectangle([x, y, x + w_, y + lp - 18], radius=(lp - 18) // 2, fill=INK)
                d.text((x + pads, y + (lp - 18 - fp.size) / 2 - 4), pl, font=fp, fill=LIME); x += w_ + gap
            y += lp
    if items:
        y += 40; x0 = 120
        for lines in items:
            check(d, x0, y + 8, 34 if small else 38, INK)
            for l in lines: d.text((x0 + 66, y), l, font=fl, fill=INK); y += ll
            y += 22
    cta = e.get("cta", "LINK IN BIO"); tw = d.textlength(cta, font=fc); y += 40
    d.rounded_rectangle([(W - tw) / 2 - 48, y, (W + tw) / 2 + 48, y + 100], radius=50, fill=INK)
    d.text(((W - tw) / 2, y + 18), cta, font=fc, fill=LIME); y += 100
    if note:
        y += 40
        for l in note: d.text(((W - d.textlength(l, font=fn)) / 2, y), l, font=fn, fill=(55, 55, 55)); y += 42
    footer(d, h, total, total, False); return im


def build(c, out):
    global SHOW_URL; SHOW_URL = c.get("show_url", True)
    total = len(c["items"]) + 2
    for plat, (h, top, bot) in SIZES.items():
        od = os.path.join(out, c["id"], plat); os.makedirs(od, exist_ok=True)
        e = dict(c["end"]); e["cta"] = c["end"].get("cta_" + plat, e.get("cta", "LINK IN BIO"))
        slides = [cover(c["cover"], h, top, bot, total)]
        slides += [item(it, i + 1, h, top, bot, i + 2, total, 1.2 if plat == "tiktok" else 1.0) for i, it in enumerate(c["items"])]
        slides.append(end(e, h, top, bot, total))
        for i, s in enumerate(slides): s.save(os.path.join(od, f"{i + 1:02d}.png"))
    return total


if __name__ == "__main__":
    only = set(sys.argv[3:])
    for c in json.load(open(sys.argv[1])):
        if not only or c["id"] in only: print(c["id"], build(c, sys.argv[2]), "slides")
