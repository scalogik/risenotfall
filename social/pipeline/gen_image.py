"""Generate one image via OpenRouter chat completions. Usage: gen_image.py MODEL OUTFILE ASPECT PROMPTFILE [REFIMAGE...]
Prints JSON: {file, cost_usd, tokens}."""
import base64, json, os, sys, urllib.request
model, out, aspect, promptfile, *refs = sys.argv[1:]
prompt = open(promptfile).read()
content = [{"type": "text", "text": prompt}]
for r in refs:
    b = base64.b64encode(open(r, "rb").read()).decode()
    content.append({"type": "image_url", "image_url": {"url": f"data:image/png;base64,{b}"}})
body = {"model": model, "messages": [{"role": "user", "content": content}],
        "modalities": os.environ.get("MODALITIES", "image,text").split(","), "image_config": {"aspect_ratio": aspect},
        "usage": {"include": True}}
req = urllib.request.Request("https://openrouter.ai/api/v1/chat/completions", data=json.dumps(body).encode(),
    headers={"Authorization": "Bearer " + os.environ["OPENROUTER_API_KEY"], "Content-Type": "application/json"})
r = json.load(urllib.request.urlopen(req, timeout=300))
msg = r["choices"][0]["message"]
imgs = msg.get("images") or []
if not imgs:
    print(json.dumps({"error": "no image", "text": msg.get("content"), "finish": r["choices"][0].get("finish_reason")})); sys.exit(1)
url = imgs[0]["image_url"]["url"]
open(out, "wb").write(base64.b64decode(url.split(",", 1)[1]))
u = r.get("usage", {})
print(json.dumps({"file": out, "cost_usd": u.get("cost"), "tokens": u.get("completion_tokens")}))
