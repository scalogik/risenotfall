"""Assemble a finished vertical video: trimmed shots + hook text + timed captions + end card + loudness.
Usage: python3 -I assemble.py SPEC.json
SPEC: {"out": "...mp4", "workdir": "...", "hook": ["line 1", "line 2"], "hook_until": 2.6,
       "shots": [{"file": "...mp4", "start": 0, "end": 8, "line": "Text with *lime* words."}],
       "endcard": {"title": "Overthinker?", "sub": "Take the free 2-minute quiz", "cta": "LINK IN BIO", "dur": 2.2},
       "board": {"x", "y", "rows", "items": [{"row": "F", "text": "...", "shot": 1, "from": 0.6}], "glow": {...}, "start": {"shot": 0}}}
Caption timing: spoken line split into 1-3 word chunks, spread over the detected speech in each shot."""
import hashlib, json, os, re, subprocess, sys, wave
import numpy as np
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
    if ec.get("simple"):
        im = Image.new("RGB", (W, H), INK); d = ImageDraw.Draw(im); y = 760
        if LOGO and os.path.exists(LOGO):
            lg = Image.open(LOGO).convert("RGB"); lg = lg.resize((1000, int(1000 * lg.height / lg.width))); im.paste(lg, ((W - 1000) // 2, y)); y += lg.height + 40
        f = fit(d, ec["cta"], 900, 64, 900); w = d.textlength(ec["cta"], font=f); x = (W - w) / 2
        d.rounded_rectangle([x - 44, y, x + w + 44, y + 110], radius=55, fill=LIME); d.text((x, y + 16), ec["cta"], font=f, fill=INK)
        im.save(path); return
    return endcard_full(ec, path)

def endcard_full(ec, path):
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

def tag_png(tg, path):
    """Small label box. style: white | lime | ink. pos: top_left | above_captions."""
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(im); f = font(800, tg.get("size", 46))
    bg, fg = {"white": (WHITE, INK), "lime": (LIME, INK), "ink": (INK + (225,), WHITE)}[tg.get("style", "white")]
    w = d.textlength(tg["text"], font=f)
    x, y = ((60, 236) if tg.get("pos", "top_left") == "top_left" else ((W - w) / 2, 1112))
    d.rounded_rectangle([x - 22, y - 12, x + w + 22, y + 62], radius=14, fill=bg); d.text((x, y), tg["text"], font=f, fill=fg)
    im.save(path)

def board_pngs(bd, wd):
    """Tier board: a base layer with row letters, one chip layer per item, and an optional lime 'glow' chip."""
    x, y, rh, w = bd.get("x", 26), bd.get("y", 400), bd.get("row_h", 78), bd.get("w", 344)
    rows = bd.get("rows", ["S", "A", "B", "C", "D", "F"]); colors = {"S": LIME, "F": (255, 104, 104)}
    def canvas(): return Image.new("RGBA", (W, H), (0, 0, 0, 0))
    im = canvas(); d = ImageDraw.Draw(im)
    d.rounded_rectangle([x, y, x + w, y + rh * len(rows) + 14], radius=22, fill=INK + (205,)); f = font(900, 46)
    for i, r in enumerate(rows):
        ty = y + 10 + i * rh; s = rh - 14
        d.rounded_rectangle([x + 10, ty, x + 10 + s, ty + s], radius=12, fill=colors.get(r, WHITE))
        tw = d.textlength(r, font=f); d.text((x + 10 + (s - tw) / 2, ty + (s - 46) / 2 - 6), r, font=f, fill=INK)
    base = os.path.join(wd, "board_base.png"); im.save(base)
    def chip(r, text, lime, path):
        ty = y + 10 + rows.index(r) * rh; s = rh - 14; cx0, cx1 = x + s + 16, x + w - 8
        im = canvas(); d = ImageDraw.Draw(im); ff = fit(d, text, 800, 36, cx1 - cx0 - 22)
        d.rounded_rectangle([cx0, ty, cx1, ty + s], radius=14, fill=LIME if lime else WHITE)
        tw = d.textlength(text, font=ff); d.text((cx0 + (cx1 - cx0 - tw) / 2, ty + (s - ff.size) / 2 - 5), text, font=ff, fill=INK)
        im.save(path); return path
    items = [chip(it["row"], it["text"], False, os.path.join(wd, f"board_{k}.png")) for k, it in enumerate(bd["items"])]
    g = bd.get("glow"); glow = chip(g["row"], g["text"], True, os.path.join(wd, "board_glow.png")) if g else None
    return base, items, glow

def cta_pngs(co, wd, start, end):
    """Dark panel + lime title, then archetype pills popping in one by one, then sub line + CTA pill. Returns layers and pop times."""
    py, stag = co.get("panel_y", 760), co.get("stagger", 0.3); layers, pops = [], []
    def canvas(): return Image.new("RGBA", (W, H), (0, 0, 0, 0))
    im = canvas(); d = ImageDraw.Draw(im); n = len(co["items"])
    bottom = py + 150 + 92 * n + 230 + (60 if co.get("sub2") else 0)
    d.rounded_rectangle([90, py, 990, bottom], radius=40, fill=INK + (215,))
    f = fit(d, co["title"], 900, 96, 820); w = d.textlength(co["title"], font=f); d.text(((W - w) / 2, py + 34), co["title"], font=f, fill=LIME)
    pth = os.path.join(wd, "cta_0.png"); im.save(pth); layers.append((pth, start, end))
    y = py + 160
    for i, it in enumerate(co["items"]):
        im = canvas(); d = ImageDraw.Draw(im); f = fit(d, it, 800, 54, 700); w = d.textlength(it, font=f)
        if it == co.get("highlight"):
            d.rounded_rectangle([(W - w) / 2 - 30, y - 8, (W + w) / 2 + 30, y + 72], radius=40, fill=LIME)
            d.text(((W - w) / 2, y), it, font=f, fill=INK)
        else:
            d.rounded_rectangle([(W - w) / 2 - 30, y - 8, (W + w) / 2 + 30, y + 72], radius=40, outline=WHITE, width=4)
            d.text(((W - w) / 2, y), it, font=f, fill=WHITE)
        t = start + stag * (i + 1)
        pth = os.path.join(wd, f"cta_{i+1}.png"); im.save(pth); layers.append((pth, t, end)); pops.append(t); y += 92
    im = canvas(); d = ImageDraw.Draw(im); y += 14
    f = fit(d, co["sub"], 800, 44, 800); w = d.textlength(co["sub"], font=f); d.text(((W - w) / 2, y), co["sub"], font=f, fill=WHITE); y += 74
    f = fit(d, co["cta"], 900, 56, 760); w = d.textlength(co["cta"], font=f); x = (W - w) / 2
    d.rounded_rectangle([x - 40, y, x + w + 40, y + 96], radius=48, fill=LIME); d.text((x, y + 14), co["cta"], font=f, fill=INK)
    if co.get("sub2"):
        f2 = fit(d, co["sub2"], 800, 40, 800); w2 = d.textlength(co["sub2"], font=f2); d.text(((W - w2) / 2, y + 116), co["sub2"], font=f2, fill=WHITE)
    t = start + stag * (n + 1); pth = os.path.join(wd, "cta_end.png"); im.save(pth); layers.append((pth, t, end)); pops.append(t)
    return layers, pops

def sfx_track(path, total, whooshes, pops, sr=48000):
    """Synthesised SFX bed: soft noise whoosh at zoom cuts, short pitched pop when CTA items appear."""
    rng = np.random.default_rng(7); out = np.zeros(int(total * sr) + sr, np.float32)
    n = int(0.32 * sr); white = rng.standard_normal(n).astype(np.float32)
    spec_ = np.fft.rfft(white); fr = np.fft.rfftfreq(n, 1 / sr); spec_ /= np.maximum(fr, 60) ** 0.5; spec_[(fr < 300) | (fr > 6000)] *= 0.2
    wh = np.fft.irfft(spec_, n).astype(np.float32); wh = wh / (np.abs(wh).max() + 1e-9) * np.sin(np.linspace(0, np.pi, n)) ** 2 * 0.10
    m = int(0.07 * sr); tt = np.arange(m) / sr; fq = np.linspace(1100, 520, m)
    pop = (np.sin(2 * np.pi * np.cumsum(fq) / sr) * np.exp(-tt * 55) * 0.16).astype(np.float32)
    for t, snd in [(t, wh) for t in whooshes] + [(t, pop) for t in pops]:
        i = max(0, int(t * sr)); j = min(len(out), i + len(snd)); out[i:j] += snd[: j - i]
    pcm = (np.clip(out, -1, 1) * 32767).astype("<i2")
    with wave.open(path, "wb") as wv:
        wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(sr); wv.writeframes(pcm.tobytes())

def main(spec):
    wd = spec["workdir"]; os.makedirs(wd, exist_ok=True); segs, caps, t0, bounds, starts = [], [], 0.0, [], []
    cache = spec.get("cache_dir", wd); os.makedirs(cache, exist_ok=True)
    for i, s in enumerate(spec["shots"]):
        hold = s.get("hold", 0.0); dur = s["end"] - s["start"] + hold
        z = s.get("zoom", 1.0); anchor = s.get("zoom_y", 0.3)
        vf = (f"scale={W}:{H}:flags=lanczos,setsar=1,fps=30" if z == 1.0 else
              f"scale={int(W*z)//2*2}:{int(H*z)//2*2}:flags=lanczos,crop={W}:{H}:(in_w-{W})/2:(in_h-{H})*{anchor},setsar=1,fps=30")
        bounds.append((t0, z, s.get("whoosh", False)))
        if hold: vf += f",tpad=stop_mode=clone:stop_duration={hold}"
        key = hashlib.sha1(json.dumps([s["file"], s["start"], s["end"], z, anchor, hold]).encode()).hexdigest()[:12]
        p = os.path.join(cache, f"shot_{key}.mov")
        if not os.path.exists(p):
            run(["ffmpeg", "-v", "error", "-y", "-ss", str(s["start"]), "-t", str(s["end"] - s["start"]), "-i", s["file"], "-vf",
                 vf, "-af", "aresample=48000,aformat=channel_layouts=stereo" + (f",apad=pad_dur={hold}" if hold else ""),
                 "-c:v", "libx264", "-preset", "veryfast", "-crf", "16", "-c:a", "pcm_s16le", p])
        segs.append(p); starts.append(t0)
        for c, a, b in place(chunks(s["line"]), speech_spans(p, dur)):
            a, b = t0 + a, t0 + b
            if spec.get("captions_after_hook"):  # hook text already shows these words
                if b <= spec["hook_until"]: continue
                a = max(a, spec["hook_until"])
            caps.append((c, a, b))
        t0 += dur
    shots_end = t0; cta_layers, pops = [], []
    tag_layers = []
    for j, tg in enumerate(spec.get("tags", [])):
        i = tg["shot"]; sd = spec["shots"][i]["end"] - spec["shots"][i]["start"] + spec["shots"][i].get("hold", 0.0)
        a = starts[i] + tg.get("from", 0.0); b = starts[i] + (sd if tg.get("to") is None else tg["to"])
        pth = os.path.join(wd, f"tag{j}.png"); tag_png(tg, pth); tag_layers.append((pth, a, b))
    co = spec.get("cta_overlay"); start = None
    if co:
        start = co.get("start")
        if start is None:
            key = co["start_at_caption"]; start = next(a for c, a, b in caps if key in c.replace("*", ""))
        caps = [(c, a, min(b, start)) for c, a, b in caps if a < start - 0.05]
        cta_layers, pops = cta_pngs(co, wd, start, shots_end)
    cta_start = start if co else shots_end
    board_layers = []
    bd = spec.get("board")
    if bd:
        at = lambda r: starts[r["shot"]] + r.get("from", 0.0)
        base_p, item_ps, glow_p = board_pngs(bd, wd)
        board_layers.append((base_p, at(bd.get("start", {"shot": 0})), cta_start))
        for it, ip in zip(bd["items"], item_ps): board_layers.append((ip, at(it), cta_start)); pops.append(at(it))
        if glow_p: board_layers.append((glow_p, at(bd["glow"]), cta_start)); pops.append(at(bd["glow"]))
    whooshes = [t - 0.12 for (t, z, w) in bounds if w and t > 0]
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
    for (pth, a, b) in tag_layers + board_layers + cta_layers:
        ins += ["-i", pth]; fc += f"[{last}][{k}:v]overlay=0:0:enable='between(t,{a:.2f},{b:.2f})'[w{k}];"; last = f"w{k}"; k += 1
    if spec.get("sfx") and (whooshes or pops):
        sp = os.path.join(wd, "sfx.wav"); sfx_track(sp, shots_end + ec["dur"], whooshes, pops); ins += ["-i", sp]
        fc += f"[ba][{k}:a]amix=inputs=2:normalize=0:duration=first[mx];[mx]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"; k += 1
    else:
        fc += "[ba]loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000[a]"
    r = run(["ffmpeg", "-v", "error", "-y", *ins, "-filter_complex", fc, "-map", f"[{last}]", "-map", "[a]", "-c:v", "libx264",
             "-preset", "veryfast", "-crf", "20", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart", spec["out"]])
    print(json.dumps({"out": spec["out"], "ok": r.returncode == 0, "err": r.stderr[-400:], "captions": [(c, round(a, 2), round(b, 2)) for c, a, b in caps]}))

if __name__ == "__main__":
    main(json.load(open(sys.argv[1])))
