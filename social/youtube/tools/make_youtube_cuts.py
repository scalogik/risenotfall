"""Turn our TikTok/Instagram renders into YouTube Shorts cuts.

The renders carry a "QUIZ IN BIO" end card. YouTube Shorts have no bio link,
so this covers the end-card panel and the logo card's pill with the YouTube
versions ("QUIZ LINK ON OUR CHANNEL"). The panel and logo-card timings are
detected from each video, so the script works on any render made with the
current edit template (panel at y 790-1450, logo card pill at y 1134-1243).

Usage:
  python make_youtube_cuts.py --fonts DIR --out OUTDIR video1.mp4 [video2.mp4 ...]
"""
import argparse, json, os, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H = 1080, 1920
LIME = (212, 242, 90)
INK = (17, 17, 17)
PANEL = (26, 26, 26)
PILLS = ["Overthinker", "Flow Check", "Mixed Signals"]


def font(fonts, name, size):
    for ext in (".ttf", ".otf", ".woff2"):
        p = os.path.join(fonts, name + ext)
        if os.path.exists(p):
            return ImageFont.truetype(p, size)
    sys.exit(f"font {name} not found in {fonts}")


def centered(d, y, text, f, fill):
    w = d.textlength(text, font=f)
    d.text(((W - w) / 2, y), text, font=f, fill=fill)


def make_panel(fonts, path):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rounded_rectangle((84, 784, 996, 1456), radius=34, fill=PANEL + (255,))
    title = font(fonts, "archivo-latin-900-normal", 78)
    pill = font(fonts, "archivo-latin-800-normal", 50)
    line = font(fonts, "inter-latin-700-normal", 38)
    btn = font(fonts, "archivo-latin-900-normal", 44)
    centered(d, 830, "Which one are you?", title, LIME)
    y = 945
    for p in PILLS:
        w = d.textlength(p, font=pill)
        d.rounded_rectangle(((W - w) / 2 - 30, y, (W + w) / 2 + 30, y + 76), radius=38, outline=(255, 255, 255), width=4)
        centered(d, y + 9, p, pill, (255, 255, 255))
        y += 92
    centered(d, 1238, "\u201cPhysical or mental?\u201d \u00b7 free 2-min quiz", line, (255, 255, 255))
    text = "QUIZ LINK ON OUR CHANNEL"
    w = d.textlength(text, font=btn)
    d.rounded_rectangle(((W - w) / 2 - 44, 1318, (W + w) / 2 + 44, 1410), radius=46, fill=LIME)
    centered(d, 1336, text, btn, INK)
    im.save(path)


def make_logo_pill(fonts, path):
    im = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(im)
    d.rectangle((150, 1120, 930, 1260), fill=INK + (255,))
    btn = font(fonts, "archivo-latin-900-normal", 44)
    text = "QUIZ LINK ON OUR CHANNEL"
    w = d.textlength(text, font=btn)
    d.rounded_rectangle(((W - w) / 2 - 44, 1140, (W + w) / 2 + 44, 1238), radius=49, fill=LIME)
    centered(d, 1161, text, btn, INK)
    im.save(path)


def detect(video):
    """Return (panel_start, panel_end, logo_start) in seconds."""
    w, h, fps = 270, 480, 20
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", video, "-vf", f"fps={fps},scale={w}:{h}",
                          "-f", "rawvideo", "-pix_fmt", "rgb24", "-"], capture_output=True, check=True).stdout
    a = np.frombuffer(raw, np.uint8).reshape(-1, h, w, 3)
    band = a[:, 195:225, 30:240].astype(np.int16)
    lime = ((band[..., 0] > 180) & (band[..., 1] > 210) & (band[..., 2] < 130)).mean(axis=(1, 2))
    on = np.where(lime > 0.04)[0]
    top = a[:, 0:150].astype(np.int16)
    logo = np.where((top.std(axis=(1, 2, 3)) < 6) & (top.mean(axis=(1, 2, 3)) < 40))[0]
    if not len(on) or not len(logo):
        raise RuntimeError(f"no end card or logo card found in {video}")
    return on.min() / fps - 0.05, (on.max() + 1) / fps + 0.05, logo.min() / fps - 0.05


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--fonts", required=True)
    ap.add_argument("--out", required=True)
    ap.add_argument("videos", nargs="+")
    a = ap.parse_args()
    os.makedirs(a.out, exist_ok=True)
    panel, pill = os.path.join(a.out, ".panel.png"), os.path.join(a.out, ".logo_pill.png")
    make_panel(a.fonts, panel)
    make_logo_pill(a.fonts, pill)
    log = []
    for v in a.videos:
        ps, pe, ls = detect(v)
        base = os.path.basename(v).rsplit(" - ", 1)[0]
        out = os.path.join(a.out, base + " - YouTube.mp4")
        fc = (f"[0:v][1:v]overlay=0:0:enable='between(t,{ps:.2f},{pe:.2f})'[a];"
              f"[a][2:v]overlay=0:0:enable='gte(t,{ls:.2f})'[v]")
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", v, "-loop", "1", "-i", panel, "-loop", "1", "-i", pill,
                        "-filter_complex", fc, "-map", "[v]", "-map", "0:a?", "-c:v", "libx264", "-crf", "18",
                        "-preset", "medium", "-pix_fmt", "yuv420p", "-c:a", "copy", "-shortest",
                        "-movflags", "+faststart", out], check=True)
        log.append({"in": os.path.basename(v), "out": os.path.basename(out), "panel": [round(ps, 2), round(pe, 2)], "logo": round(ls, 2)})
        print(json.dumps(log[-1]))
    os.remove(panel); os.remove(pill)


if __name__ == "__main__":
    main()
