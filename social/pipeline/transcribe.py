"""Transcribe clips' audio with an audio-capable model via OpenRouter. Usage: transcribe.py FILE.mp3 [...]"""
import base64, json, os, sys, urllib.request
H = {"Authorization": "Bearer " + os.environ["OPENROUTER_API_KEY"], "Content-Type": "application/json"}
for f in sys.argv[1:]:
    b = base64.b64encode(open(f, "rb").read()).decode()
    body = {"model": os.environ.get("ASR_MODEL", "qwen/qwen3.8-omni-flash"), "max_tokens": 200, "messages": [{"role": "user", "content": [
        {"type": "text", "text": "Transcribe exactly the English words spoken in this audio, verbatim, nothing else. If nothing is spoken, reply NONE."},
        {"type": "input_audio", "input_audio": {"data": b, "format": "mp3"}}]}]}
    try:
        r = json.load(urllib.request.urlopen(urllib.request.Request("https://openrouter.ai/api/v1/chat/completions", data=json.dumps(body).encode(), headers=H), timeout=120))
        print(os.path.basename(f), "|", r["choices"][0]["message"]["content"].strip())
    except urllib.error.HTTPError as e:
        print(os.path.basename(f), "| error", e.code)
