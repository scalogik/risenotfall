"""Compose the 15 s 3D vessel video: upscale the ray-marched base (vessel.c), add text, end card and synthesized sound.

Usage: RNF_FONTS=... RNF_LOGO=... python3 compose_vessel.py BASE.mp4 OUT.mp4 [--cta "LINK IN BIO"]
No AI imagery, voice or metadata. Facts: NIDDK (diabetes, high blood pressure, smoking, heart and blood-vessel disease
are causes of ED) and the American Urological Association (ED as a risk marker for heart disease), as cited on our
Flow Check result page.
"""
import json, os, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, DUR = 1080, 1920, 15.0
FONTS = os.environ.get("RNF_FONTS", "fonts"); LOGO = os.environ.get("RNF_LOGO")
INK, WHITE, LIME = (17, 17, 17), (255, 255, 255), (212, 242, 90)
TMP = "/tmp/compose_vessel"; os.makedirs(TMP, exist_ok=True)
CTA = sys.argv[sys.argv.index("--cta") + 1] if "--cta" in sys.argv else "LINK IN BIO"

def font(kind, size): return ImageFont.truetype(os.path.join(FONTS, "Inter-700.ttf" if kind == "inter" else f"Archivo-{kind}.ttf"), size)

def wrap(d, text, f, maxw):
    lines, cur = [], ""
    for w in text.split(" "):
        t = (cur + " " + w).strip()
        if d.textlength(t, font=f) <= maxw or not cur: cur = t
        else: lines.append(cur); cur = w
    return lines + [cur]

def card(blocks, path, dim=0):
    """blocks: (text, kind, size, color, box, y). Text gets a soft shadow so it reads on red."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, int(dim * 255))); sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d, ds = ImageDraw.Draw(im), ImageDraw.Draw(sh)
    for text, kind, size, color, box, y in blocks:
        f = font(kind, size); lines = wrap(d, text, f, 900); lh = int(size * 1.22)
        for i, l in enumerate(lines):
            tw = d.textlength(l, font=f); x = (W - tw) / 2; yy = y + i * lh
            if box: d.rounded_rectangle([x - 22, yy - 8, x + tw + 22, yy + size * 1.1], radius=18, fill=box)
            else: ds.text((x + 3, yy + 4), l, font=f, fill=(0, 0, 0, 190))
            d.text((x, yy), l, font=f, fill=color)
    sh = sh.filter(ImageFilter.GaussianBlur(6)); Image.alpha_composite(sh, im).save(path); return path

def end_card(path):
    im = Image.new("RGBA", (W, H), (12, 6, 8, 215)); d = ImageDraw.Draw(im); y = 520
    if LOGO:
        lg = Image.open(LOGO).convert("RGBA"); lg = lg.resize((560, int(560 * lg.height / lg.width))); px = np.array(lg)
        px[(px[..., :3].max(axis=2) < 40), 3] = 0; lg = Image.fromarray(px); im.alpha_composite(lg, ((W - lg.width) // 2, 400)); y = 640
    for text, kind, size, color in [("Physical or mental?", 900, 100, WHITE), ("Find out in 2 minutes. Free quiz.", "inter", 52, LIME)]:
        f = font(kind, size)
        for l in wrap(d, text, f, 940): d.text(((W - d.textlength(l, font=f)) / 2, y), l, font=f, fill=color); y += int(size * 1.25)
    f = font(900, 74); tw = d.textlength(CTA, font=f); y += 50
    d.rounded_rectangle([(W - tw) / 2 - 50, y, (W + tw) / 2 + 50, y + 120], radius=60, fill=LIME); d.text(((W - tw) / 2, y + 20), CTA, font=f, fill=INK)
    f = font("inter", 32); y += 210
    for l in wrap(d, "Sources: NIDDK (NIH), American Urological Association. General information, not medical advice.", f, 860):
        d.text(((W - d.textlength(l, font=f)) / 2, y), l, font=f, fill=(190, 190, 190)); y += 44
    im.save(path); return path

# (png, start, end) — the hook is on screen from frame 1
OVER = [
    (card([("Erections run on blood flow.", 900, 96, WHITE, None, 260)], f"{TMP}/o1.png"), 0.0, 3.7),
    (card([("Here's what can block it.", 900, 64, INK, LIME, 1420)], f"{TMP}/o1b.png"), 1.3, 3.7),
    (card([("Diabetes, high blood pressure and smoking can narrow these vessels.", 900, 76, WHITE, None, 240)], f"{TMP}/o2.png"), 3.9, 7.9),
    (card([("These arteries are small,", 900, 80, WHITE, None, 240), ("so trouble can show up here first.", 900, 80, INK, LIME, 1380)], f"{TMP}/o3.png"), 8.1, 11.4),
    (card([("ED can be an early heart signal.", "inter", 50, WHITE, None, 1625)], f"{TMP}/o3b.png"), 9.2, 11.4),
    (end_card(f"{TMP}/end.png"), 11.6, DUR),
]

def audio(path, sr=48000):
    n = int(DUR * sr); x = np.zeros(n); rng = np.random.default_rng(9); t = np.arange(n) / sr
    def add(t0, sig, g):
        i = int(t0 * sr); j = min(n, i + len(sig)); x[i:j] += g * sig[: j - i]
    # muffled flow: brown noise, swelling with each beat
    br = np.cumsum(rng.standard_normal(n)); br -= np.convolve(br, np.ones(4800) / 4800, "same"); br /= np.abs(br).max()
    beat_env = 0.55 + 0.45 * np.exp(-((t * 66 / 60) % 1) * 5)
    x += 0.5 * br * beat_env * np.clip(t / 0.4, 0, 1)
    k = np.arange(int(0.16 * sr)) / sr; thump = np.sin(2 * np.pi * 48 * k) * np.exp(-k * 26)
    for b in range(int(DUR * 66 / 60)):
        t0 = b * 60 / 66; g = 0.9 if t0 < 11.6 else 0.5
        add(t0, thump, g); add(t0 + 0.17, thump, g * 0.6)
    # tension drone while the vessel narrows
    kk = np.arange(int(4.2 * sr)) / sr; drone = np.sin(2 * np.pi * (55 + 8 * kk) * kk) * np.sin(np.pi * kk / 4.2) ** 2
    add(3.9, drone, 0.35)
    wl = int(0.45 * sr); sw = np.convolve(rng.standard_normal(wl), np.ones(16) / 16, "same") * np.sin(np.linspace(0, np.pi, wl)) ** 2
    pop = np.sin(2 * np.pi * 760 * np.arange(int(0.09 * sr)) / sr) * np.exp(-np.arange(int(0.09 * sr)) / sr * 45)
    for s in (3.8, 8.0, 11.5): add(s, sw, 0.6)
    for s in (1.3, 9.2, 12.1): add(s, pop, 0.45)
    x = x / np.abs(x).max() * 0.85
    with wave.open(path, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((x * 32767).astype(np.int16).tobytes())

def loud(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float([l for l in r.splitlines() if l.strip().startswith("I:")][-1].split()[1])

if __name__ == "__main__":
    base, out = sys.argv[1], sys.argv[2]; wav = f"{TMP}/a.wav"; audio(wav)
    cmd = ["ffmpeg", "-v", "error", "-y", "-i", base]
    for p, a, b in OVER: cmd += ["-loop", "1", "-t", f"{DUR}", "-i", p]
    cmd += ["-i", wav]
    fc = ["[0:v]scale=1080:1920:flags=lanczos,eq=contrast=1.06:saturation=1.08,format=rgba[v0]"]; cur = "v0"
    for i, (p, a, b) in enumerate(OVER, start=1):
        fin = "" if a == 0 else f"fade=in:st={a}:d=0.25:alpha=1,"  # the hook is fully visible on frame 1
        fc.append(f"[{i}:v]format=rgba,{fin}fade=out:st={max(a, b - 0.2)}:d=0.2:alpha=1[o{i}]")
        fc.append(f"[{cur}][o{i}]overlay=0:0:enable='between(t,{a},{b})'[v{i}]"); cur = f"v{i}"
    fc.append(f"[{cur}]format=yuv420p[vout]")
    na = len(OVER) + 1; tmp = out + ".tmp.mp4"
    subprocess.run(cmd + ["-filter_complex", ";".join(fc), "-map", "[vout]", "-map", f"{na}:a", "-t", f"{DUR}", "-r", "30",
                          "-c:v", "libx264", "-preset", "medium", "-crf", "18", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", tmp], check=True)
    gain = -14 - loud(tmp)
    for _ in range(3):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", tmp, "-c:v", "copy", "-af", f"volume={gain:.2f}dB,alimiter=limit=0.84:level=false",
                        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-movflags", "+faststart", out], check=True)
        lu = loud(out)
        if abs(lu + 14) <= 0.6: break
        gain += -14 - lu
    os.remove(tmp); print("wrote", out, "loudness", round(lu, 1))
