"""Assemble a finished vertical video: trimmed shots + hook text + timed captions + end card + loudness.
Usage: python3 -I assemble.py SPEC.json
SPEC: {"out": "...mp4", "workdir": "...", "hook": ["line 1", "line 2"], "hook_until": 2.6,
       "shots": [{"file": "...mp4", "start": 0, "end": 8, "line": "Text with *lime* words."}],
       "endcard": {"title": "Overthinker?", "sub": "Take the free 2-minute quiz", "cta": "LINK IN BIO", "dur": 2.2}}
Caption timing: spoken line split into 1-3 word chunks, spread over the detected speech in each shot."""
import json, os, re, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920
INK, WHITE, LIME, BLUE = (17, 17, 17), (255, 255, 255), (212, 242, 90), (43, 75, 255)
HERE = os.path.dirname(os.path.abspath(__file__))
FONT_DIR = os.environ.get("RNF_FONTS", os.path.join(HERE, "..", "fonts"))
LOGO = os.environ.get("RNF_LOGO", "")
def font(w, size): return ImageFont.truetype(os.path.join(FONT_DIR, f"Archivo-{w}.ttf"), size)
def run(cmd): return subprocess.run(cmd, capture_output=True, text=True)

def speech_spans(path, dur):
    r = run(["ffmpeg", "-hide_banner", "-i", path, "-af", "silencedetect=n=-32dB:d=0.25", "-f", "null", "-"])
    starts = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]
    ends = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    sil = list(zip(starts, ends + [dur] * (len(starts) - len(ends))))
    spans, t = [], 0.0
    for a, b in sil:
        if a - t > 0.15: spans.append((t, a))
        t = b
    if dur - t > 0.15: spans.append((t, dur))
    return spans or [(0.3, dur - 0.3)]

def chunks(line):
    words, out, cur = line.split(), [], []
    for w in words:
        cur.append(w)
        if len(cur) == 3 or len(" ".join(cur)) > 14 or re.search(r"[.?!,…]\**$", w):
            out.append(" ".join(cur)); cur = []
    if cur: out.append(" ".join(cur))
    return out

def place(chs, spans):
    total = sum(b - a for a, b in spans); weights = [len(c.replace("*", "")) + 2 for c in chs]; S = sum(weights)
    def at(x):  # map speech-time x to clip time
        for a, b in spans:
            if x <= b - a: return a + x
            x -= b - a
        return spans[-1][1]
    res, acc = [], 0.0
    for c, w in zip(chs, weights):
        d = total * w / S; res.append((c, at(acc), at(acc + d) if acc + d < total else spans[-1][1])); acc += d
    return res

def caption_png(text, path):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = font(800, 76)
    parts = re.split(r"(\*[^*]+\*)", text); segs = [(p.strip("*"), p.startswith("*")) for p in parts if p]
    widths = [d.textlength(s, font=f) for s, _ in segs]; x = (W - sum(widths)) / 2; y = 1210
    for (s, hi), w in zip(segs, widths):
        d.text((x, y), s, font=f, fill=LIME if hi else WHITE, stroke_width=7, stroke_fill=INK); x += w
    im.save(path)

def fit(d, txt, w, size, maxw=960):
    f = font(w, size)
    while d.textlength(txt, font=f) > maxw and size > 30: size -= 2; f = font(w, size)
    return f

def hook_png(lines, path, y=300):
    """Each line gets its own box; a line wrapped in *stars* gets a lime box."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    for ln in lines:
        lime = ln.startswith("*") and ln.endswith("*"); ln = ln.strip("*")
        f = fit(d, ln, 900, 70); w = d.textlength(ln, font=f); x = (W - w) / 2
        d.rounded_rectangle([x - 26, y - 14, x + w + 26, y + 84], radius=18, fill=LIME if lime else WHITE)
        d.text((x, y), ln, font=f, fill=INK); y += 112
    im.save(path)

def endcard_png(ec, path):
    """Logo, lime title, optional white 'lines' (e.g. archetypes), sub line, lime CTA pill."""
    im = Image.new("RGB", (W, H), INK); d = ImageDraw.Draw(im); lines = ec.get("lines", [])
    y = 520 if not lines else 380
    if LOGO and os.path.exists(LOGO):
        lg = Image.open(LOGO).convert("RGB"); lg = lg.resize((1000, int(1000 * lg.height / lg.width))); im.paste(lg, ((W - 1000) // 2, y)); y += lg.height + 60
    f = fit(d, ec["title"], 900, 110); w = d.textlength(ec["title"], font=f); d.text(((W - w) / 2, y), ec["title"], font=f, fill=LIME); y += 160
    for ln in lines:
        f = fit(d, ln, 800, 60); w = d.textlength(ln, font=f)
        d.rounded_rectangle([(W - w) / 2 - 30, y - 10, (W + w) / 2 + 30, y + 78], radius=40, outline=WHITE, width=4)
        d.text(((W - w) / 2, y), ln, font=f, fill=WHITE); y += 108
    y += 20 if lines else 0
    f = fit(d, ec["sub"], 800, 58); w = d.textlength(ec["sub"], font=f); d.text(((W - w) / 2, y), ec["sub"], font=f, fill=WHITE); y += 130
    f = font(900, 64); w = d.textlength(ec["cta"], font=f); x = (W - w) / 2
    d.rounded_rectangle([x - 44, y, x + w + 44, y + 110], radius=55, fill=LIME); d.text((x, y + 16), ec["cta"], font=f, fill=INK)
    im.save(path)

def main(spec):
    wd = spec["workdir"]; os.makedirs(wd, exist_ok=True); segs, caps, t0 = [], [], 0.0
    for i, s in enumerate(spec["shots"]):
        p = os.path.join(wd, f"shot{i}.mp4"); dur = s["end"] - s["start"]
        run(["ffmpeg", "-v", "error", "-y", "-ss", str(s["start"]), "-t", str(dur), "-i", s["file"], "-vf",
             f"scale={W}:{H}:flags=lanczos,setsar=1,fps=30", "-af", "aresample=48000,aformat=channel_layouts=stereo",
             "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-c:a", "pcm_s16le", p.replace(".mp4", ".mov")])
        p = p.replace(".mp4", ".mov"); segs.append(p)
        for c, a, b in place(chunks(s["line"]), speech_spans(p, dur)):
            a, b = t0 + a, t0 + b
            if spec.get("captions_after_hook"):  # hook text already shows these words
                if b <= spec["hook_until"]: continue
                a = max(a, spec["hook_until"])
            caps.append((c, a, b))
        t0 += dur
    ec = spec["endcard"]; ecp = os.path.join(wd, "endcard.png"); endcard_png(ec, ecp)
    ecv = os.path.join(wd, "endcard.mov")
    run(["ffmpeg", "-v", "error", "-y", "-loop", "1", "-t", str(ec["dur"]), "-i", ecp, "-f", "lavfi", "-t", str(ec["dur"]), "-i",
         "anullsrc=r=48000:cl=stereo", "-vf", "fps=30,format=yuv420p", "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-c:a", "pcm_s16le", "-shortest", ecv])
    segs.append(ecv)
    ins, fc = [], ""
    for i, p in enumerate(segs): ins += ["-i", p]; fc += f"[{i}:v][{i}:a]"
    fc += f"concat=n={len(segs)}:v=1:a=1[bv][ba];"
    n = len(segs); hp = os.path.join(wd, "hook.png"); hook_png(spec["hook"], hp, spec.get("hook_y", 300)); ins += ["-i", hp]
    fc += f"[bv][{n}:v]overlay=0:0:enable='between(t,0,{spec['hook_until']})'[v0];"; k = n + 1; last = "v0"
    for j, (c, a, b) in enumerate(caps):
        cp = os.path.join(wd, f"cap{j}.png"); caption_png(c, cp); ins += ["-i", cp]
        fc += f"[{last}][{k}:v]overlay=0:0:enable='between(t,{a:.2f},{b:.2f})'[v{j+1}];"; last = f"v{j+1}"; k += 1
    fc += "[ba]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
    r = run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", fc, "-map", f"[{last}]", "-map", "[a]", "-c:v", "libx264",
             "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", spec["out"]])
    print(json.dumps({"out": spec["out"], "ok": r.returncode == 0, "err": r.stderr[-400:], "captions": [(c, round(a, 2), round(b, 2)) for c, a, b in caps]}))

if __name__ == "__main__":
    main(json.load(open(sys.argv[1])))
