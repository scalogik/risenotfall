"""30 s code-drawn motion graphic: "5 habits linked to ED". No AI imagery, no AI voice (flat icons, text, synthesized SFX).

Usage: RNF_FONTS=... RNF_LOGO=... python3 motion_habits.py OUT.mp4
Facts: NHS erection problems page and NIDDK ED symptoms & causes (see social/carousels/2026-W52.json, set C01).
"""
import math, os, subprocess, sys, wave
import cairocffi as cairo
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS, DUR = 1080, 1920, 30, 30.0
FONT_DIR = os.environ.get("RNF_FONTS", "fonts"); LOGO = os.environ.get("RNF_LOGO")
INK, WHITE, LIME, BLUE, RED, AMBER, GREY = (17, 17, 17), (255, 255, 255), (212, 242, 90), (43, 75, 255), (255, 92, 92), (240, 178, 60), (150, 150, 160)
TMP = "/tmp/motion_txt"; os.makedirs(TMP, exist_ok=True)

HOOK, BLOOD, H0, HD, CHECK, END = (0.0, 3.0), (3.0, 5.5), 5.5, 4.0, (25.5, 27.3), (27.3, 30.0)
HABITS = [("Smoking", "On every major list of ED risk factors."),
          ("Too much alcohol", "UK guidance: no more than 14 units a week."),
          ("Sitting all day", "Told you. Get moving every day."),
          ("Extra weight", "Overweight and obesity are linked to ED."),
          ("Stress & anxiety", "They can cause it, or make it worse.")]

# ---------- text as cached PNG surfaces (PIL renders the fonts, cairo composites) ----------
_cache = {}
def text(s, weight, size, color, box=None, maxw=900, align="center"):
    key = (s, weight, size, color, box, maxw, align)
    if key in _cache: return _cache[key]
    f = ImageFont.truetype(os.path.join(FONT_DIR, "Inter-700.ttf" if weight == "inter" else f"Archivo-{weight}.ttf"), size)
    d = ImageDraw.Draw(Image.new("RGBA", (1, 1))); words, lines, cur = s.split(), [], ""
    for w_ in words:
        t = (cur + " " + w_).strip()
        if d.textlength(t, font=f) <= maxw or not cur: cur = t
        else: lines.append(cur); cur = w_
    lines.append(cur); lh = int(size * 1.22); pad = 22 if box else 0
    tw = int(max(d.textlength(l, font=f) for l in lines)) + 2 * pad; th = lh * len(lines) + 2 * pad
    im = Image.new("RGBA", (tw, th), (0, 0, 0, 0)); dd = ImageDraw.Draw(im)
    if box: dd.rounded_rectangle([0, 0, tw - 1, th - 1], radius=18, fill=box + (255,))
    for i, l in enumerate(lines):
        x = (tw - dd.textlength(l, font=f)) / 2 if align == "center" else pad
        dd.text((x, pad + i * lh - size * 0.06), l, font=f, fill=color + (255,))
    p = os.path.join(TMP, f"t{len(_cache)}.png"); im.save(p)
    _cache[key] = cairo.ImageSurface.create_from_png(p); return _cache[key]

def put(ctx, surf, cx, cy, a=1.0, s=1.0):
    if a <= 0 or s <= 0.001: return
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s)
    ctx.set_source_surface(surf, -surf.get_width() / 2, -surf.get_height() / 2); ctx.paint_with_alpha(min(1, a)); ctx.restore()

# ---------- easing ----------
def clamp(x): return max(0.0, min(1.0, x))
def out(x): x = clamp(x); return 1 - (1 - x) ** 3
def back(x):
    x = clamp(x); c = 1.70158; return 1 + (c + 1) * (x - 1) ** 3 + c * (x - 1) ** 2
def rgb(c, a=1.0): return (c[0] / 255, c[1] / 255, c[2] / 255, a)
def beat(t, bpm=72):
    ph = (t * bpm / 60) % 1; return math.exp(-ph * 9) + 0.6 * math.exp(-max(0, ph - 0.18) * 9) * (ph > 0.18)

# ---------- icons ----------
def heart(ctx, cx, cy, s, col, a=1.0):
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s / 100, s / 100)
    ctx.move_to(0, 70); ctx.curve_to(-120, -10, -80, -110, 0, -50); ctx.curve_to(80, -110, 120, -10, 0, 70); ctx.close_path()
    ctx.set_source_rgba(*rgb(col, a)); ctx.fill(); ctx.restore()

def vessels(ctx, t, a):
    for dx in (-70, 70):
        ctx.move_to(540 + dx * 0.4, 700); ctx.curve_to(540 + dx, 820, 540 + dx * 1.6, 980, 540 + dx * 1.2, 1220)
        ctx.set_line_width(26); ctx.set_source_rgba(*rgb(RED, 0.22 * a)); ctx.set_dash([]); ctx.stroke_preserve()
        ctx.set_line_width(10); ctx.set_source_rgba(*rgb(RED, a)); ctx.set_dash([28, 26], -t * 260); ctx.stroke()
    ctx.set_dash([])

def cigarette(ctx, lt, a):
    ctx.set_source_rgba(*rgb(WHITE, a)); ctx.rectangle(330, 780, 380, 64); ctx.fill()
    ctx.set_source_rgba(*rgb(AMBER, a)); ctx.rectangle(710, 780, 110, 64); ctx.fill()
    g = 0.7 + 0.3 * math.sin(lt * 17); ctx.set_source_rgba(1, 0.35 * g + 0.2, 0.1, a); ctx.rectangle(300, 780, 32, 64); ctx.fill()
    for k in range(3):
        ph = (lt * 0.6 + k / 3) % 1; y0 = 770 - ph * 380; sway = math.sin(lt * 2 + k) * 40
        ctx.move_to(316 + k * 8, 770); ctx.curve_to(260 + sway, 700, 380 - sway, 620, 316 + sway, y0)
        ctx.set_line_width(14 - k * 3); ctx.set_source_rgba(*rgb(GREY, a * (1 - ph) * 0.8)); ctx.stroke()

def beer(ctx, lt, a):
    lvl = 980 - out(lt / 2.2) * 360
    ctx.move_to(400, 560); ctx.line_to(430, 990); ctx.line_to(650, 990); ctx.line_to(680, 560); ctx.close_path()
    ctx.save(); ctx.clip(); ctx.new_path(); ctx.set_source_rgba(*rgb(AMBER, a)); ctx.rectangle(380, lvl, 320, 1000); ctx.fill()
    ctx.set_source_rgba(*rgb(WHITE, a)); [ctx.arc(420 + i * 34, lvl, 22, 0, 2 * math.pi) or ctx.fill() for i in range(8)]
    for i in range(9):
        by = 980 - ((lt * 160 + i * 47) % max(1, 980 - lvl)); ctx.arc(450 + (i * 53) % 180, by, 6, 0, 2 * math.pi); ctx.set_source_rgba(1, 1, 1, 0.55 * a); ctx.fill()
    ctx.restore(); ctx.move_to(400, 560); ctx.line_to(430, 990); ctx.line_to(650, 990); ctx.line_to(680, 560)
    ctx.set_line_width(10); ctx.set_source_rgba(*rgb(WHITE, a)); ctx.stroke()

def chair(ctx, lt, a):
    c = rgb(BLUE, a); ctx.set_source_rgba(*c)
    def rr(x, y, w, h, r):
        ctx.new_sub_path(); ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0); ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
        ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi); ctx.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); ctx.close_path(); ctx.fill()
    rr(440, 560, 200, 250, 40); rr(400, 820, 280, 60, 26); ctx.rectangle(528, 880, 24, 110); ctx.fill()
    ctx.set_line_width(14); ctx.set_source_rgba(*rgb(WHITE, a))
    for ang in (-150, -110, -70, -30, 10):
        r = math.radians(ang + 180); ctx.move_to(540, 995); ctx.line_to(540 + 150 * math.cos(r) * 1.0, 995 + 40 * math.sin(r) + 20); ctx.stroke()
    mins = int(360 + out(lt / 3.0) * 192); put(ctx, text(f"Today: {mins // 60}h {mins % 60:02d}m sitting", "inter", 40, LIME), 540, 500, a)

def belt(ctx, lt, a):
    ctx.set_source_rgba(0.47, 0.31, 0.2, a); ctx.rectangle(150, 760, 780, 90); ctx.fill()
    holes = [600 + i * 70 for i in range(5)]
    for x in holes: ctx.arc(x, 805, 12, 0, 2 * math.pi); ctx.set_source_rgba(0.1, 0.07, 0.05, a); ctx.fill()
    bx = 420 + out((lt - 0.4) / 2.2) * 290
    ctx.set_line_width(16); ctx.set_source_rgba(*rgb(LIME, a)); ctx.rectangle(bx - 70, 730, 140, 150); ctx.stroke()
    ctx.rectangle(bx - 4, 760, 8, 90); ctx.fill()
    put(ctx, text("last notch", "inter", 38, GREY), 880, 690, a * clamp((lt - 2.4) * 3))

def cloud(ctx, lt, a):
    ctx.set_source_rgba(0.36, 0.36, 0.42, a)
    for (x, y, r) in [(440, 720, 110), (560, 660, 140), (690, 730, 110), (560, 770, 120)]: ctx.arc(x, y, r, 0, 2 * math.pi); ctx.fill()
    flash = (lt % 1.4) < 0.25
    if flash:
        ctx.move_to(570, 800); ctx.line_to(500, 950); ctx.line_to(560, 950); ctx.line_to(510, 1090); ctx.line_to(640, 900); ctx.line_to(575, 900); ctx.line_to(630, 800); ctx.close_path()
        ctx.set_source_rgba(*rgb(LIME, a)); ctx.fill()
    ctx.set_line_width(6); ctx.set_source_rgba(*rgb(BLUE, a * 0.8))
    for i in range(10):
        x = 420 + i * 30; y = 860 + ((lt * 500 + i * 61) % 260); ctx.move_to(x, y); ctx.line_to(x - 10, y + 36); ctx.stroke()

ICONS = [cigarette, beer, chair, belt, cloud]

# ---------- scenes ----------
def dots(ctx, cur, a):
    for i in range(5):
        x = 540 + (i - 2) * 46; ctx.arc(x, 230, 13 if i == cur else 9, 0, 2 * math.pi)
        ctx.set_source_rgba(*rgb(LIME if i == cur else (90, 90, 90), a)); ctx.fill()

def frame(ctx, t):
    ctx.set_source_rgb(*[c / 255 for c in INK]); ctx.paint()
    if t < HOOK[1]:
        lt = t; fade = 1 - clamp((t - 2.75) * 4)
        heart(ctx, 540, 520, 120 * (1 + 0.07 * beat(t)), RED, fade)
        put(ctx, text("5 habits", 900, 130, WHITE), 540, 800, fade * clamp(lt * 4), back(lt * 2.5))
        put(ctx, text("linked to ED", 900, 130, INK, box=LIME), 540, 960, fade * clamp((lt - 0.25) * 4), back((lt - 0.25) * 2.5))
        put(ctx, text("You're doing #3 right now.", "inter", 56, WHITE), 540, 1160, fade * clamp((lt - 1.2) * 3))
    elif t < BLOOD[1]:
        lt = t - BLOOD[0]; a = clamp(lt * 4) * (1 - clamp((t - (BLOOD[1] - 0.25)) * 4))
        vessels(ctx, t, a); heart(ctx, 540, 600, 190 * (1 + 0.08 * beat(t)), RED, a)
        put(ctx, text("It all runs on blood flow.", 900, 84, WHITE, maxw=880), 540, 1390, a, back(lt * 2.5))
        put(ctx, text("Your heart is the engine.", "inter", 50, LIME), 540, 1530, a * clamp((lt - 0.6) * 3))
    elif t < CHECK[0]:
        i = int((t - H0) // HD); lt = t - H0 - i * HD
        a = clamp(lt * 4) * (1 - clamp((lt - (HD - 0.25)) * 4)); slide = (1 - out(lt * 3)) * 120
        dots(ctx, i, a)
        put(ctx, text(f"{i + 1:02d}", 900, 150, BLUE), 540, 370, a, back(lt * 3))
        ctx.save(); ctx.translate(slide, 0); ICONS[i](ctx, lt, a); ctx.restore()
        title, sub = HABITS[i]
        put(ctx, text(title, 900, 96, INK, box=LIME), 540, 1190, a * clamp((lt - 0.3) * 4), back((lt - 0.3) * 3))
        put(ctx, text(sub, "inter", 54, WHITE, maxw=860), 540, 1340, a * clamp((lt - 0.8) * 3))
    elif t < END[0]:
        lt = t - CHECK[0]; a = clamp(lt * 4) * (1 - clamp((t - (END[0] - 0.2)) * 5))
        heart(ctx, 540, 560, 150 * (1 + 0.08 * beat(t)), RED, a)
        put(ctx, text("Keeps happening?", 900, 88, WHITE, maxw=1000), 540, 850, a, back(lt * 3))
        put(ctx, text("Get checked.", 900, 96, INK, box=LIME), 540, 1000, a * clamp((lt - 0.25) * 4), back((lt - 0.25) * 3))
        put(ctx, text("ED can be a sign of another health problem, like diabetes or high blood pressure.", "inter", 46, WHITE, maxw=860), 540, 1200, a * clamp((lt - 0.6) * 3))
    else:
        lt = t - END[0]; a = clamp(lt * 4)
        if LOGO: put(ctx, LOGO_S, 540, 470, a)
        put(ctx, text("Physical or mental?", 900, 104, WHITE, maxw=900), 540, 760, a, back(lt * 3))
        put(ctx, text("Free 2-minute quiz", "inter", 56, LIME), 540, 900, a * clamp((lt - 0.3) * 4))
        pulse = 1 + 0.05 * math.sin(max(0, lt - 0.7) * 6) * (lt > 0.7)
        put(ctx, text("LINK IN BIO", 900, 76, INK, box=LIME), 540, 1080, a * clamp((lt - 0.5) * 4), back((lt - 0.5) * 3) * pulse)
        put(ctx, text("Sources: NHS, NIDDK (NIH). General information, not medical advice.", "inter", 32, GREY, maxw=820), 540, 1300, a * clamp((lt - 0.8) * 3))

# ---------- audio: heartbeat bed + whoosh per scene + pop per title ----------
def audio(path, sr=48000):
    n = int(DUR * sr); x = np.zeros(n); tt = np.arange(n) / sr; rng = np.random.default_rng(3)
    def add(t0, sig, g):
        i = int(t0 * sr); j = min(n, i + len(sig)); x[i:j] += g * sig[: j - i]
    thump = np.sin(2 * np.pi * 52 * np.arange(int(0.18 * sr)) / sr) * np.exp(-np.arange(int(0.18 * sr)) / sr * 28)
    for k in range(int(DUR * 72 / 60)):
        t0 = k * 60 / 72
        if t0 < HOOK[1] or BLOOD[0] <= t0 < BLOOD[1] or CHECK[0] <= t0 < END[0]: g = 0.55
        else: g = 0.22
        add(t0, thump, g); add(t0 + 0.18, thump, g * 0.6)
    wl = int(0.35 * sr); noise = rng.standard_normal(wl); env = np.sin(np.linspace(0, np.pi, wl)) ** 2
    sweep = np.convolve(noise, np.ones(18) / 18, mode="same") * env
    pop = np.sin(2 * np.pi * np.linspace(900, 500, int(0.09 * sr)) * np.arange(int(0.09 * sr)) / sr) * np.exp(-np.arange(int(0.09 * sr)) / sr * 45)
    scene_starts = [BLOOD[0]] + [H0 + i * HD for i in range(5)] + [CHECK[0], END[0]]
    for s in scene_starts: add(s - 0.12, sweep, 0.35)
    for s in [0.0, 0.25] + [H0 + i * HD + 0.3 for i in range(5)] + [CHECK[0] + 0.25, END[0] + 0.5]: add(s, pop, 0.5)
    x = x / max(1e-6, np.abs(x).max()) * 0.8; pcm = (x * 32767).astype(np.int16)
    with wave.open(path, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())

if __name__ == "__main__":
    out_mp4 = sys.argv[1]; LOGO_S = None
    if LOGO:
        lg = Image.open(LOGO).convert("RGBA"); lg = lg.resize((560, int(560 * lg.height / lg.width))); lp = os.path.join(TMP, "logo.png"); lg.save(lp)
        LOGO_S = cairo.ImageSurface.create_from_png(lp)
    wav = os.path.join(TMP, "audio.wav"); audio(wav); silent = out_mp4 + ".v.mp4"
    surf = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); ctx = cairo.Context(surf)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", silent], stdin=subprocess.PIPE)
    for k in range(int(DUR * FPS)):
        frame(ctx, k / FPS); surf.flush(); enc.stdin.write(bytes(surf.get_data()))
    enc.stdin.close(); enc.wait()
    import json as _j
    m = subprocess.run(["ffmpeg", "-hide_banner", "-i", wav, "-af", "loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json", "-f", "null", "-"], capture_output=True, text=True).stderr
    m = _j.loads(m[m.rindex("{"):]); ln = (f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={m['input_i']}:measured_TP={m['input_tp']}:measured_LRA={m['input_lra']}"
                                         f":measured_thresh={m['input_thresh']}:offset={m['target_offset']}:linear=true,volume=11dB,alimiter=limit=0.84:level=false")  # heartbeat is peaky: limit to reach about -14 LUFS
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-af", ln, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k",
                    "-ar", "48000", "-shortest", "-movflags", "+faststart", out_mp4], check=True)
    os.remove(silent); print("wrote", out_mp4)
