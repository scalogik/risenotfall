"""Text-slide carousels (TikTok photo mode, Instagram carousel) from a JSON list. No AI imagery, so no AI label needed.

Usage: python3 make_slides.py CAROUSELS.json OUT_DIR
JSON: [{"id": "C01 ED habits", "cover": {"lines": ["6 everyday habits", "*linked to ED*"], "sub": "..."},
        "items": [{"title": "Smoking", "body": "..."}], "end": {"title": "...", "sub": "...", "cta": "...", "note": "..."}}]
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
    for word in text.split():
        t = (cur + " " + word).strip()
        if d.textlength(t, font=f) <= maxw or not cur: cur = t
        else: lines.append(cur); cur = word
    if cur: lines.append(cur)
    return lines


def footer(d, h, idx, total, dark):
    f = inter(30); c = (150, 150, 150) if not dark else (190, 190, 190)
    y = h - (440 if h == 1920 else 80)
    d.text((80, y), "risenotfall.com", font=f, fill=c)
    t = f"{idx}/{total}"; d.text((W - 80 - d.textlength(t, font=f), y), t, font=f, fill=c)


def cover(c, h, top, bot, total):
    im = Image.new("RGB", (W, h), INK); d = ImageDraw.Draw(im)
    f = archivo(900, 104); rows = []
    for line in c["lines"]:
        hi = line.startswith("*") and line.endswith("*"); txt = line.strip("*")
        for l in wrap(d, txt, f, W - 200): rows.append((l, hi))
    sub = c.get("sub"); fs = inter(46)
    block = len(rows) * 138 + (90 if sub else 0)
    y = top + (bot - top - block) // 2 - 40
    for l, hi in rows:
        tw = d.textlength(l, font=f)
        if hi: d.rounded_rectangle([80 - 18, y - 6, 80 + tw + 18, y + 124], radius=16, fill=LIME)
        d.text((80, y), l, font=f, fill=INK if hi else WHITE); y += 138
    if sub: d.text((80, y + 40), sub, font=fs, fill=(200, 200, 200))
    fy = h - (440 if h == 1920 else 80) - 90; fsw = inter(48)
    d.text((80, fy), "Swipe", font=fsw, fill=LIME); ax = 80 + d.textlength("Swipe", font=fsw) + 22; ay = fy + 30
    d.line([(ax, ay), (ax + 46, ay)], fill=LIME, width=7); d.polygon([(ax + 40, ay - 16), (ax + 62, ay), (ax + 40, ay + 16)], fill=LIME)
    footer(d, h, 1, total, True); return im


def item(it, n, h, top, bot, idx, total, k=1.0):
    im = Image.new("RGB", (W, h), PAPER); d = ImageDraw.Draw(im)
    d.rounded_rectangle([40, top - 70, W - 40, bot + 40], radius=48, outline=INK, width=5)
    fn, ft, fb = archivo(900, int(150 * k)), archivo(900, int(84 * k)), inter(int(54 * k)); th, bh = int(112 * k), int(78 * k)
    title = wrap(d, it["title"], ft, W - 220); body = wrap(d, it["body"], fb, W - 200)
    block = int(170 * k) + len(title) * th + 40 + len(body) * bh
    y = top + max(0, (bot - top - block) // 2) - 30
    label = it.get("label", f"{n:02d}")
    d.text((80, y), label, font=fn, fill=BLUE); y += int(190 * k)
    for l in title:
        tw = d.textlength(l, font=ft)
        d.rounded_rectangle([80 - 14, y + 2, 80 + tw + 14, y + th - 8], radius=14, fill=LIME)
        d.text((80, y), l, font=ft, fill=INK); y += th
    y += 40
    for l in body: d.text((80, y), l, font=fb, fill=INK); y += bh
    footer(d, h, idx, total, False); return im


def end(e, h, top, bot, total):
    im = Image.new("RGB", (W, h), LIME); d = ImageDraw.Draw(im)
    ft, fs, fc, fn = archivo(900, 112), inter(50), archivo(900, 52), inter(32)
    title = wrap(d, e["title"], ft, W - 160); sub = wrap(d, e.get("sub", ""), fs, W - 160)
    note = wrap(d, e.get("note", ""), fn, W - 160)
    block = len(title) * 130 + 30 + len(sub) * 70 + 150 + len(note) * 46
    y = top + (bot - top - block) // 2
    for l in title: d.text(((W - d.textlength(l, font=ft)) / 2, y), l, font=ft, fill=INK); y += 130
    y += 30
    for l in sub: d.text(((W - d.textlength(l, font=fs)) / 2, y), l, font=fs, fill=INK); y += 70
    cta = e.get("cta", "QUIZ IN BIO"); tw = d.textlength(cta, font=fc); y += 40
    d.rounded_rectangle([(W - tw) / 2 - 44, y, (W + tw) / 2 + 44, y + 92], radius=46, fill=INK)
    d.text(((W - tw) / 2, y + 16), cta, font=fc, fill=LIME); y += 150
    for l in note: d.text(((W - d.textlength(l, font=fn)) / 2, y), l, font=fn, fill=(60, 60, 60)); y += 46
    footer(d, h, total, total, False); return im


def build(c, out):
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
    for c in json.load(open(sys.argv[1])):
        print(c["id"], build(c, sys.argv[2]), "slides")
