"""Find speech runs between pauses in a take and transcribe each run separately, to place cuts and captions exactly.
Usage: python3 -I align.py TAKE.mp4 [...]   (needs OPENROUTER_API_KEY; ~$0.0001 per run)"""
import base64, json, os, re, subprocess, sys, tempfile, urllib.request
from concurrent.futures import ThreadPoolExecutor

H = {"Authorization": "Bearer " + os.environ.get("OPENROUTER_API_KEY", ""), "Content-Type": "application/json"}

def runs(path, gap=float(os.environ.get("ALIGN_GAP", "0.25")), thr="-32dB"):
    r = subprocess.run(["ffmpeg", "-hide_banner", "-i", path, "-af", f"silencedetect=n={thr}:d={gap}", "-f", "null", "-"], capture_output=True, text=True)
    dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", path], capture_output=True, text=True).stdout)
    st = [float(x) for x in re.findall(r"silence_start: ([\d.]+)", r.stderr)]; en = [float(x) for x in re.findall(r"silence_end: ([\d.]+)", r.stderr)]
    sil = list(zip(st, en + [dur] * (len(st) - len(en)))); out, t = [], 0.0
    for a, b in sil:
        if a - t > 0.12: out.append((round(t, 2), round(a, 2)))
        t = b
    if dur - t > 0.12: out.append((round(t, 2), round(dur, 2)))
    return out

def asr(path, a, b):
    with tempfile.NamedTemporaryFile(suffix=".mp3") as f:
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", str(max(0, a - 0.05)), "-to", str(b + 0.05), "-i", path, "-vn", "-ac", "1", "-ar", "16000", "-b:a", "48k", f.name])
        data = base64.b64encode(open(f.name, "rb").read()).decode()
    body = {"model": "qwen/qwen3.8-omni-flash", "max_tokens": 80, "messages": [{"role": "user", "content": [
        {"type": "text", "text": "Transcribe the English words spoken in this short clip, verbatim. If there are no words (only a breath, sip or noise), reply NONE."},
        {"type": "input_audio", "input_audio": {"data": data, "format": "mp3"}}]}]}
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request("https://openrouter.ai/api/v1/chat/completions", data=json.dumps(body).encode(), headers=H), timeout=90))
        return r["choices"][0]["message"]["content"].strip()
    except Exception as e:
        return f"ERR {e}"

if __name__ == "__main__":
    for p in sys.argv[1:]:
        rs = runs(p)
        with ThreadPoolExecutor(8) as ex: txt = list(ex.map(lambda ab: asr(p, *ab), rs))
        print(f"== {os.path.basename(p)}")
        for (a, b), t in zip(rs, txt): print(f"  {a:6.2f}-{b:6.2f}  {t}")
