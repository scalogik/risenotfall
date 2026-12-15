"""Submit one OpenRouter video job, poll, download. Usage: gen_video.py MODEL OUT.mp4 PROMPTFILE FIRSTFRAME.jpg [DURATION] [RES]
Prints JSON {file, cost_usd, seconds_elapsed, status}."""
import base64, json, os, sys, time, urllib.request
model, out, pf, frame, *rest = sys.argv[1:]
dur = int(rest[0]) if rest else 8; res = rest[1] if len(rest) > 1 else "720p"
H = {"Authorization": "Bearer " + os.environ["OPENROUTER_API_KEY"], "Content-Type": "application/json"}
def call(url, body=None):
    req = urllib.request.Request(url, data=json.dumps(body).encode() if body else None, headers=H)
    try: return json.load(urllib.request.urlopen(req, timeout=120))
    except urllib.error.HTTPError as e: return {"status": "http_error", "error": f"{e.code} {e.read().decode()[:500]}"}
b64 = base64.b64encode(open(frame, "rb").read()).decode()
body = {"model": model, "prompt": open(pf).read(), "aspect_ratio": "9:16", "resolution": res, "duration": dur,
        "generate_audio": True, "seed": 7,
        "frame_images": [{"type": "image_url", "image_url": {"url": "data:image/" + ("png" if frame.endswith(".png") else "jpeg") + ";base64," + b64}, "frame_type": "first_frame"}]}
t0 = time.time(); r = call("https://openrouter.ai/api/v1/videos", body)
if r.get("status") in ("http_error", "failed") or "polling_url" not in r:
    print(json.dumps({"file": out, "status": "submit_failed", "error": r.get("error", r)})); sys.exit(1)
poll = r["polling_url"]; poll = poll if poll.startswith("http") else "https://openrouter.ai" + poll
while True:
    time.sleep(10); s = call(poll)
    if s.get("status") in ("completed", "failed", "cancelled", "expired") or time.time() - t0 > int(os.environ.get("MAX_WAIT", "900")): break
if s.get("status") != "completed":
    print(json.dumps({"file": out, "status": s.get("status"), "error": s.get("error"), "polling_url": poll, "cost_usd": (s.get("usage") or {}).get("cost")})); sys.exit(1)
url = (s.get("unsigned_urls") or [None])[0]
req = urllib.request.Request(url if url.startswith("http") else "https://openrouter.ai" + url, headers={"Authorization": H["Authorization"]})
open(out, "wb").write(urllib.request.urlopen(req, timeout=300).read())
print(json.dumps({"file": out, "status": "completed", "cost_usd": (s.get("usage") or {}).get("cost"), "seconds_elapsed": round(time.time() - t0)}))
