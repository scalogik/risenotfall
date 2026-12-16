"""30 s code-drawn motion graphic, v2: "ED is your body's check-engine light". No AI imagery, voice or metadata.

Hook: check-engine light blinks -> tape slapped over it ("...most men do this.") -> tape ripped off: "ED is that light."
Then 5 habits push a gauge into the red (NHS / NIDDK facts, same as carousel C01), lights flip to fixed, quiz end card.
Usage: RNF_FONTS=... RNF_LOGO=... python3 motion_dashboard.py OUT.mp4 [--end "LINK IN BIO"]
"""
import math, os, subprocess, sys, wave, json
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import cairocffi as cairo, cv2, numpy as np
from PIL import Image
import motion_habits as mh
from motion_habits import text, put, clamp, out, back, rgb, INK, WHITE, LIME, BLUE, RED, AMBER, GREY

W, H, FPS, DUR = 1080, 1920, 30, 30.0
HOOK_END, INTRO_END, HAB0, HD, FIX0, END0 = 3.2, 6.0, 6.0, 3.6, 24.0, 27.0
SLAP, RIP = 1.0, 2.3
HABITS = [("Smoking", "On every major list of ED risk factors.", mh.cigarette),
          ("Too much alcohol", "UK limit: 14 units a week.", mh.beer),
          ("Sitting all day", "The engine needs miles. Move every day.", mh.chair),
          ("Extra weight", "Overweight and obesity are linked to ED.", mh.belt),
          ("Stress & anxiety", "They can cause it, or make it worse.", mh.cloud)]
GC = (540, 860); GR = 290; A0, A1 = 0.75 * math.pi, 2.25 * math.pi
REDLINES = [HAB0 + i * HD + 1.25 for i in range(5)]

def engine_icon(ctx, cx, cy, s, col, a):
    ctx.save(); ctx.translate(cx, cy); ctx.scale(s, s); ctx.set_source_rgba(*rgb(col, a))
    for x0, y0, x1, y1 in [(-0.6, -0.3, 0.55, 0.45), (-0.32, -0.52, 0.22, -0.3), (-0.12, -0.62, 0.02, -0.5), (-0.86, -0.08, -0.6, 0.24)]:
        ctx.rectangle(x0, y0, x1 - x0, y1 - y0); ctx.fill()
    ctx.rectangle(-0.94, -0.26, 0.08, 0.68); ctx.fill()
    ctx.move_to(0.55, -0.14); ctx.line_to(0.92, -0.36); ctx.line_to(0.92, 0.46); ctx.line_to(0.55, 0.26); ctx.close_path(); ctx.fill()
    ctx.set_source_rgba(0.07, 0.07, 0.07, a); ctx.rectangle(-0.42, -0.12, 0.8, 0.07); ctx.fill(); ctx.rectangle(-0.42, 0.12, 0.8, 0.07); ctx.fill()
    ctx.restore()

def tape(ctx, cx, cy, ang, s, a):
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.scale(s, s)
    w, h = 560, 150; pts = [(-w / 2, -h / 2), (w / 2, -h / 2)]
    for k in range(7): pts.append((w / 2 + (14 if k % 2 == 0 else 0), -h / 2 + (k + 1) * h / 7))
    pts.append((-w / 2, h / 2))
    for k in range(7): pts.append((-w / 2 - (14 if k % 2 == 0 else 0), h / 2 - (k + 1) * h / 7))
    ctx.move_to(*pts[0]); [ctx.line_to(*p) for p in pts[1:]]; ctx.close_path()
    ctx.set_source_rgba(0.62, 0.63, 0.66, a); ctx.fill()
    ctx.set_source_rgba(1, 1, 1, 0.25 * a); ctx.rectangle(-w / 2, -h / 2, w, 20); ctx.fill()
    ctx.set_line_width(2); ctx.set_source_rgba(0.45, 0.46, 0.5, 0.6 * a)
    for k in range(-260, 261, 26): ctx.move_to(k, -h / 2); ctx.line_to(k + 14, h / 2); ctx.stroke()
    ctx.restore()

def gauge(ctx, v, a, glow=False):
    cx, cy = GC; ang = A0 + (A1 - A0) * v
    if not glow:
        ctx.set_line_width(22); ctx.set_source_rgba(1, 1, 1, 0.08 * a); ctx.arc(cx, cy, GR, A0, A1); ctx.stroke()
        for k in range(11):
            t = A0 + (A1 - A0) * k / 10; r0 = GR - 46 if k % 5 == 0 else GR - 34
            ctx.move_to(cx + r0 * math.cos(t), cy + r0 * math.sin(t)); ctx.line_to(cx + (GR - 18) * math.cos(t), cy + (GR - 18) * math.sin(t))
            ctx.set_line_width(6 if k % 5 == 0 else 3); ctx.set_source_rgba(1, 1, 1, 0.5 * a); ctx.stroke()
    red0 = A0 + (A1 - A0) * 0.75
    ctx.set_line_width(22); ctx.set_source_rgba(*rgb(RED, a * (0.35 if not glow else 0))); ctx.arc(cx, cy, GR, red0, A1); ctx.stroke()
    col = LIME if v < 0.5 else (AMBER if v < 0.75 else RED)
    ctx.set_source_rgba(*rgb(col, a)); ctx.arc(cx, cy, GR, A0, max(A0 + 0.01, ang)); ctx.stroke()
    ctx.set_line_width(12); ctx.set_source_rgba(*rgb(RED if v >= 0.75 else WHITE, a)); ctx.move_to(cx, cy)
    ctx.line_to(cx + (GR - 60) * math.cos(ang), cy + (GR - 60) * math.sin(ang)); ctx.stroke()
    if not glow: ctx.set_source_rgba(0.85, 0.85, 0.85, a); ctx.arc(cx, cy, 26, 0, 2 * math.pi); ctx.fill()

def lights(ctx, t, a, glow=False, y=1480, scale=1.0, fixed_from=None):
    for i in range(5):
        x = 540 + (i - 2) * 150 * scale; on = t >= REDLINES[i]
        fixed = fixed_from is not None and t >= fixed_from + i * 0.35
        col = LIME if fixed else (AMBER if on else (70, 70, 74))
        if glow and not (on or fixed): continue
        ctx.set_source_rgba(*rgb(col, a)); ctx.arc(x, y, 50 * scale, 0, 2 * math.pi); ctx.fill()
        if not glow and not fixed: put(ctx, text(f"{i + 1}", 900, int(52 * scale), INK if on else GREY), x, y + 2, a)
        if not glow and fixed:
            ctx.set_line_width(12 * scale); ctx.set_source_rgba(*rgb(INK, a)); ctx.move_to(x - 20 * scale, y + 2 * scale); ctx.line_to(x - 4 * scale, y + 18 * scale); ctx.line_to(x + 24 * scale, y - 16 * scale); ctx.stroke()

def camera(t):
    z = 1.0 + 0.05 * clamp(t / HOOK_END) if t < HOOK_END else 1.0 + 0.02 * ((t - HOOK_END) % HD) / HD
    sx = sy = 0.0
    for t0, amp in [(SLAP, 22)] + [(r, 9) for r in REDLINES]:
        if t >= t0: d = t - t0; e = amp * math.exp(-d * 11); sx += e * math.sin(d * 70); sy += e * math.cos(d * 53)
    return z, sx, sy

def scene(ctx, t, glow):
    """Everything that moves with the camera. glow=True draws only the light-emitting parts."""
    if t < HOOK_END:
        blink = (t * 2.0) % 1 < 0.7 or t > RIP
        if glow and SLAP + 0.06 <= t < RIP + 0.15: blink = False  # tape blocks the light
        if not glow:
            gauge(ctx, 0.08, 0.5)
        if blink: engine_icon(ctx, GC[0], GC[1], 190, AMBER, 1.0)
        if not glow and t >= SLAP:
            if t < RIP: k = out((t - SLAP) / 0.12); tape(ctx, GC[0], GC[1], -0.14, 1.5 - 0.5 * k, k)
            else: k = out((t - RIP) / 0.35); tape(ctx, GC[0] + 500 * k, GC[1] - 700 * k, -0.14 - 1.2 * k, 1.0, 1 - k)
    elif t < INTRO_END:
        lt = t - HOOK_END; a = 1 - clamp((t - (INTRO_END - 0.3)) * 4)
        engine_icon(ctx, GC[0], 560, 110 + 10 * math.sin(lt * 6), AMBER, a)
    elif t < FIX0:
        i = int((t - HAB0) // HD); lt = t - HAB0 - i * HD
        a = clamp(lt * 5) * (1 - clamp((lt - (HD - 0.2)) * 5))
        v = 0.08 + 0.86 * out((lt - 0.25) / 1.0) + 0.02 * math.sin(lt * 31) * (lt > 1.25)
        gauge(ctx, v, a, glow); lights(ctx, t, 1.0, glow)
        if not glow:
            ctx.save(); ctx.translate(540, 920); ctx.scale(0.42, 0.42); ctx.translate(-540, -780); HABITS[i][2](ctx, lt, a); ctx.restore()
    elif t < END0:
        lt = t - FIX0; a = 1 - clamp((t - (END0 - 0.25)) * 4)
        lights(ctx, t, a, glow, y=1000, scale=1.25, fixed_from=FIX0 + 0.6)

def overlay(ctx, t):
    """Text: never shakes."""
    if t < HOOK_END:
        put(ctx, text("When this light comes on…", 900, 70, WHITE, maxw=1020), 540, 330, 1.0, 1 + 0.12 * (1 - out(t * 4)))
        if SLAP <= t < RIP: put(ctx, text("…most men do this.", 900, 78, WHITE, maxw=960), 540, 1310, 1, back((t - SLAP) * 5))
        if t >= RIP:
            put(ctx, text("ED is that light.", 900, 104, INK, box=LIME), 540, 1310, 1, back((t - RIP) * 4))
            fl = 0.55 * (1 - clamp((t - RIP) / 0.25)); ctx.set_source_rgba(1, 1, 1, fl); ctx.paint()
    elif t < INTRO_END:
        lt = t - HOOK_END; a = 1 - clamp((t - (INTRO_END - 0.3)) * 4)
        put(ctx, text("It can be a sign of diabetes, high blood pressure or heart disease.", 900, 66, WHITE, maxw=900), 540, 860, a * clamp(lt * 4), back(lt * 3))
        put(ctx, text("So what's under the hood?", 900, 72, INK, box=LIME), 540, 1180, a * clamp((lt - 1.2) * 4), back((lt - 1.2) * 3))
    elif t < FIX0:
        i = int((t - HAB0) // HD); lt = t - HAB0 - i * HD; a = clamp(lt * 5) * (1 - clamp((lt - (HD - 0.2)) * 5))
        put(ctx, text(f"{i + 1:02d}", 900, 92, BLUE), 540, 300, a, back(lt * 4))
        put(ctx, text(HABITS[i][0], 900, 92, INK, box=LIME), 540, 420, a * clamp((lt - 0.1) * 5), back((lt - 0.1) * 4))
        put(ctx, text(HABITS[i][1], "inter", 52, WHITE, maxw=900), 540, 1290, a * clamp((lt - 0.6) * 4))
    elif t < END0:
        lt = t - FIX0; a = 1 - clamp((t - (END0 - 0.25)) * 4)
        put(ctx, text("Most of these,", 900, 92, WHITE), 540, 640, a * clamp(lt * 5), back(lt * 4))
        put(ctx, text("you can change.", 900, 92, INK, box=LIME), 540, 770, a * clamp((lt - 0.3) * 5), back((lt - 0.3) * 4))
    else:
        lt = t - END0; a = clamp(lt * 4)
        if LOGO_S: put(ctx, LOGO_S, 540, 470, a)
        put(ctx, text("Physical or mental?", 900, 104, WHITE, maxw=900), 540, 760, a, back(lt * 3))
        put(ctx, text("Find out in 2 minutes. Free quiz.", "inter", 52, LIME, maxw=900), 540, 900, a * clamp((lt - 0.3) * 4))
        ring = (lt - 0.6) % 1.0; ctx.set_line_width(6); ctx.set_source_rgba(*rgb(LIME, a * (1 - ring) * (lt > 0.6))); e = 8 + 34 * ring
        ctx.new_sub_path(); ctx.arc(540 + 170 + e - 60, 1090, 60 + e, -math.pi / 2, math.pi / 2); ctx.arc(540 - 170 - e + 60, 1090, 60 + e, math.pi / 2, 1.5 * math.pi); ctx.close_path(); ctx.stroke()
        put(ctx, text(END_CTA, 900, 76, INK, box=LIME), 540, 1090, a * clamp((lt - 0.5) * 4), back((lt - 0.5) * 3))
        put(ctx, text("Sources: NHS, NIDDK (NIH). General information, not medical advice.", "inter", 32, GREY, maxw=820), 540, 1330, a * clamp((lt - 0.8) * 3))

def background(t):
    bg = np.zeros((H, W, 4), np.uint8); yy, xx = np.mgrid[0:H, 0:W]
    d = np.sqrt(((xx - 540) / 900.0) ** 2 + ((yy - 860) / 1100.0) ** 2); v = np.clip(34 - 22 * d, 12, 34).astype(np.uint8)
    bg[..., 0] = v + 4; bg[..., 1] = v; bg[..., 2] = v; bg[..., 3] = 255; return bg

# ---------- audio ----------
def audio(path, sr=48000):
    n = int(DUR * sr); x = np.zeros(n); rng = np.random.default_rng(5)
    def add(t0, sig, g):
        i = max(0, int(t0 * sr)); j = min(n, i + len(sig)); x[i:j] += g * sig[: j - i]
    def tone(f, d, dec): k = np.arange(int(d * sr)) / sr; return np.sin(2 * np.pi * f * k) * np.exp(-k * dec)
    chime = tone(1318, 0.6, 6) + 0.7 * np.concatenate([np.zeros(int(0.12 * sr)), tone(988, 0.48, 6)])
    for t0 in (0.02, 0.48 * 2, 1.9): add(t0, chime, 0.35)
    burst = rng.standard_normal(int(0.12 * sr)) * np.exp(-np.arange(int(0.12 * sr)) / sr * 40)
    add(SLAP, np.convolve(burst, np.ones(30) / 30, "same") * 3, 0.9); add(SLAP, tone(70, 0.2, 18), 0.9)
    rl = int(0.35 * sr); rip = rng.standard_normal(rl) * np.sin(np.linspace(0, np.pi, rl)) * (0.5 + 0.5 * np.sin(np.linspace(0, 90, rl)))
    add(RIP - 0.05, rip, 0.45)
    k = np.arange(int((END0 - HOOK_END) * sr)) / sr
    idle = (np.sin(2 * np.pi * 32 * k) + 0.5 * np.sin(2 * np.pi * 64 * k) + 0.25 * np.sin(2 * np.pi * 96 * k)) * (0.65 + 0.35 * np.sin(2 * np.pi * 7 * k))
    idle *= np.minimum(1, k / 0.6) * np.minimum(1, (k[-1] - k) / 0.5); add(HOOK_END, idle, 0.16)
    wl = int(0.5 * sr); sw = np.convolve(rng.standard_normal(wl), np.ones(14) / 14, "same") * np.sin(np.linspace(0, np.pi, wl)) ** 2
    pop = tone(760, 0.09, 45)
    for i in range(5):
        s = HAB0 + i * HD; add(s - 0.1, sw, 0.5); add(s + 0.1, pop, 0.4)
        for b in range(2): add(REDLINES[i] + b * 0.16, tone(880, 0.1, 20), 0.35)
    for i in range(5): add(FIX0 + 0.6 + i * 0.35, tone(660 * 2 ** (i / 12 * 3), 0.14, 18), 0.4)
    rev = np.arange(int(0.9 * sr)) / sr; f = 40 + 140 * (rev / 0.9) ** 2
    add(END0 - 0.2, np.sin(2 * np.pi * np.cumsum(f) / sr) * np.exp(-((rev - 0.6) ** 2) / 0.08) * 0.8, 0.6); add(END0 + 0.5, pop, 0.5)
    x = x / np.abs(x).max() * 0.85; pcm = (x * 32767).astype(np.int16)
    with wave.open(path, "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes(pcm.tobytes())

def loudness(path):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", "ebur128", "-f", "null", "-"], capture_output=True, text=True).stderr
    return float([l for l in r.splitlines() if l.strip().startswith("I:")][-1].split()[1])

if __name__ == "__main__":
    out_mp4 = sys.argv[1]; END_CTA = sys.argv[sys.argv.index("--end") + 1] if "--end" in sys.argv else "LINK IN BIO"
    LOGO_S = None; L = os.environ.get("RNF_LOGO")
    if L:
        lg = Image.open(L).convert("RGBA"); lg = lg.resize((560, int(560 * lg.height / lg.width))); px = np.array(lg); px[(px[..., :3].max(axis=2) < 40), 3] = 0; lg = Image.fromarray(px); lp = "/tmp/motion_txt/logo2.png"; lg.save(lp)
        LOGO_S = cairo.ImageSurface.create_from_png(lp)
    wav = "/tmp/motion_txt/dash.wav"; audio(wav); silent = out_mp4 + ".v.mp4"
    bg = background(0); main = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); cm = cairo.Context(main)
    gs = cairo.ImageSurface(cairo.FORMAT_ARGB32, W // 4, H // 4); cg = cairo.Context(gs)
    ov = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H); co = cairo.Context(ov)
    enc = subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "bgra", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                            "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p", silent], stdin=subprocess.PIPE)
    for fi in range(int(DUR * FPS)):
        t = fi / FPS; z, sx, sy = camera(t)
        for c, s in ((cm, 1.0), (cg, 0.25)):
            c.identity_matrix(); c.set_operator(cairo.OPERATOR_CLEAR); c.paint(); c.set_operator(cairo.OPERATOR_OVER)
            c.scale(s, s); c.translate(540 + sx, 960 + sy); c.scale(z, z); c.translate(-540, -960)
        scene(cm, t, False); scene(cg, t, True)
        co.identity_matrix(); co.set_operator(cairo.OPERATOR_CLEAR); co.paint(); co.set_operator(cairo.OPERATOR_OVER); overlay(co, t)
        for s_ in (main, gs, ov): s_.flush()
        m = np.ndarray((H, W, 4), np.uint8, main.get_data()); g = np.ndarray((H // 4, W // 4, 4), np.uint8, gs.get_data())
        o = np.ndarray((H, W, 4), np.uint8, ov.get_data())
        frame = bg.copy(); am = m[..., 3:4].astype(np.uint16)  # premultiplied OVER: dst = src + dst*(1-a)
        frame = (m + (frame.astype(np.uint16) * (255 - am) // 255)).astype(np.uint8)
        gl = cv2.resize(cv2.GaussianBlur(g, (0, 0), 7), (W, H), interpolation=cv2.INTER_LINEAR); frame = cv2.add(frame, gl)
        ao = o[..., 3:4].astype(np.uint16); frame = (o + (frame.astype(np.uint16) * (255 - ao) // 255)).astype(np.uint8)
        enc.stdin.write(frame.tobytes())
    enc.stdin.close(); enc.wait()
    mux = out_mp4 + ".a.mp4"
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", mux], check=True)
    gain = -14 - loudness(mux)
    for _ in range(3):
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", silent, "-i", wav, "-af", f"volume={gain:.2f}dB,alimiter=limit=0.84:level=false", "-c:v", "copy",
                        "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-shortest", "-movflags", "+faststart", out_mp4], check=True)
        lu = loudness(out_mp4)
        if abs(lu + 14) <= 0.6: break
        gain += -14 - lu
    for p in (silent, mux): os.remove(p)
    print("wrote", out_mp4, "loudness", lu)
