"""Objective checks on generated shots. Usage: python3 -I analyze.py SPEC.json [SPEC.json ...]
Per shot: voice pitch (median F0), voice timbre vector, speech rate inputs, motion, mouth-audio sync proxy, sharpness.
Per video: voice drift between shots, colour jump at each cut."""
import json, subprocess, sys
import numpy as np, cv2, librosa

FPS = 24
import os
# Face detector data: opencv/data/haarcascades/haarcascade_frontalface_default.xml on GitHub
CASCADE = cv2.CascadeClassifier(os.environ.get("RNF_CASCADE", "haarcascade_frontalface_default.xml"))

def frames(path, start, end, w=360, h=640):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start), "-t", str(end - start), "-i", path, "-vf", f"fps={FPS},scale={w}:{h}", "-f", "rawvideo", "-pix_fmt", "bgr24", "-"]
    raw = subprocess.run(cmd, capture_output=True).stdout
    return np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3)

def audio(path, start, end, sr=16000):
    cmd = ["ffmpeg", "-v", "error", "-ss", str(start), "-t", str(end - start), "-i", path, "-vn", "-ac", "1", "-ar", str(sr), "-f", "f32le", "-"]
    return np.frombuffer(subprocess.run(cmd, capture_output=True).stdout, np.float32), sr

def face_boxes(fr):
    boxes, last = [], None
    for i, f in enumerate(fr):
        if i % 3 == 0:
            g = cv2.cvtColor(f, cv2.COLOR_BGR2GRAY)
            d = CASCADE.detectMultiScale(g, 1.1, 5, minSize=(50, 50))
            if len(d): last = max(d, key=lambda b: b[2] * b[3])
        boxes.append(last)
    return boxes

def shot_metrics(path, start, end):
    fr = frames(path, start, end); y, sr = audio(path, start, end)
    gray = np.stack([cv2.cvtColor(f, cv2.COLOR_BGR2GRAY) for f in fr]).astype(np.float32)
    motion = float(np.mean(np.abs(np.diff(gray, axis=0))))
    boxes = face_boxes(fr); mouth = []
    for g, b in zip(gray, boxes):
        if b is None: mouth.append(np.nan); continue
        x, yy, w, h = b; m = g[yy + int(0.68 * h): yy + int(0.95 * h), x + int(0.28 * w): x + int(0.72 * w)]
        mouth.append(float(np.mean(m < np.percentile(g[yy:yy + h, x:x + w], 12))) if m.size else np.nan)  # dark-pixel share = open mouth
    mouth = np.array(mouth); hop = sr // FPS
    rms = librosa.feature.rms(y=y, frame_length=hop * 2, hop_length=hop)[0][: len(mouth)]
    n = min(len(rms), len(mouth)); ok = ~np.isnan(mouth[:n]); sync, lag = np.nan, 0
    if ok.sum() > 48:
        a = (rms[:n] - rms[:n].mean()) / (rms[:n].std() + 1e-9); v = np.where(ok, mouth[:n], np.nanmean(mouth[:n]))
        v = (v - v.mean()) / (v.std() + 1e-9); best = (-9, 0)
        for L in range(-6, 7):
            c = np.corrcoef(a[max(0, -L): n - max(0, L)], v[max(0, L): n - max(0, -L)])[0, 1]
            if c > best[0]: best = (c, L)
        sync, lag = best
    f0, vflag, _ = librosa.pyin(y, fmin=70, fmax=400, sr=sr, frame_length=1024)
    f0v = f0[vflag & ~np.isnan(f0)]
    mf = librosa.feature.mfcc(y=y, sr=sr, n_mfcc=14)[1:, : len(vflag)][:, vflag[: librosa.feature.mfcc(y=y, sr=sr, n_mfcc=14).shape[1]]]
    sharp = []
    for i in range(0, len(fr), max(1, len(fr) // 6)):
        b = boxes[i]
        if b is not None:
            x, yy, w, h = b; sharp.append(cv2.Laplacian(cv2.cvtColor(fr[i][yy:yy + h, x:x + w], cv2.COLOR_BGR2GRAY), cv2.CV_64F).var())
    return {"f0_median": float(np.median(f0v)) if len(f0v) else None, "timbre": mf.mean(axis=1) if mf.size else None,
            "motion": round(motion, 2), "sync_corr": None if np.isnan(sync) else round(float(sync), 2), "sync_lag_ms": int(lag * 1000 / FPS),
            "sharpness": round(float(np.median(sharp)), 0) if sharp else None, "first": fr[0], "last": fr[-1]}

def lab(f): return cv2.cvtColor(cv2.resize(f, (90, 160)), cv2.COLOR_BGR2LAB).astype(np.float32)

for sp in sys.argv[1:]:
    spec = json.load(open(sp)); rows = [shot_metrics(s["file"], s["start"], s["end"]) for s in spec["shots"]]
    f0s = [r["f0_median"] for r in rows if r["f0_median"]]
    tim = [r["timbre"] for r in rows if r["timbre"] is not None]
    cos = [float(np.dot(a, b) / (np.linalg.norm(a) * np.linalg.norm(b))) for i, a in enumerate(tim) for b in tim[i + 1:]]
    cuts = [round(float(np.mean(np.abs(lab(rows[i]["last"]) - lab(rows[i + 1]["first"])))), 1) for i in range(len(rows) - 1)]
    print(json.dumps({"video": spec["out"].split("/")[-1],
        "shots": [{k: r[k] for k in ["f0_median", "motion", "sync_corr", "sync_lag_ms", "sharpness"]} for r in rows],
        "voice_f0_spread_pct": round(100 * (max(f0s) / min(f0s) - 1), 1) if f0s else None,
        "voice_timbre_min_cos": round(min(cos), 3) if cos else None, "cut_colour_jump": cuts}, default=lambda o: round(o, 1)))
