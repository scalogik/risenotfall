"""Upload and schedule Rise Not Fall YouTube Shorts with the YouTube Data API.

Standard library only (Python 3.9+). Two commands:

  auth   Run once on your own computer. Opens Google sign-in, then prints a
         refresh token. Sign in with the account that manages the channel
         and pick the Rise Not Fall channel.
           python youtube_upload.py auth --client-secret client_secret.json

  run    Uploads every queue item that is due within --days days and has no
         video_id yet. Each video is uploaded as private with publishAt set,
         so YouTube itself publishes it at the scheduled time. The video id
         is written back into the queue so nothing is uploaded twice.
           python youtube_upload.py run --queue queue.json [--days 8] [--dry-run]

Credentials for `run` come from the environment:
  YT_CLIENT_ID, YT_CLIENT_SECRET, YT_REFRESH_TOKEN

Note: until the Google Cloud project passes YouTube's API compliance audit,
YouTube locks every API upload as private and the schedule won't make it
public. Run with --dry-run until the audit is approved.

Queue format (JSON):
{
  "timezone": "America/New_York",
  "publish_time": "19:00",
  "defaults": {"category_id": "23", "tags": [...], "description_footer": "..."},
  "items": [
    {"id": "W52-01", "file": "Shorts/W52-01 ... - YouTube.mp4", "date": "2026-12-21",
     "title": "...", "description": "...", "tags": [...],
     "pinned_comment": "...", "video_id": null}
  ]
}
File paths are relative to the queue file.
"""
import argparse, datetime as dt, http.server, json, os, secrets, sys, threading, time
import urllib.error, urllib.parse, urllib.request, webbrowser
from zoneinfo import ZoneInfo

SCOPE = "https://www.googleapis.com/auth/youtube.upload"
AUTH_URL = "https://accounts.google.com/o/oauth2/v2/auth"
TOKEN_URL = "https://oauth2.googleapis.com/token"
UPLOAD_URL = "https://www.googleapis.com/upload/youtube/v3/videos?uploadType=resumable&part=snippet,status"


def post_form(url, data):
    req = urllib.request.Request(url, data=urllib.parse.urlencode(data).encode(), method="POST")
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.load(r)


# ---------- auth (run once, on your own computer) ----------

def cmd_auth(a):
    cfg = json.load(open(a.client_secret))
    cfg = cfg.get("installed") or cfg.get("web")
    state = secrets.token_urlsafe(16)
    result = {}

    class H(http.server.BaseHTTPRequestHandler):
        def do_GET(self):
            q = urllib.parse.parse_qs(urllib.parse.urlparse(self.path).query)
            if q.get("state", [None])[0] == state:
                result.update({k: v[0] for k, v in q.items()})
            self.send_response(200); self.end_headers()
            self.wfile.write(b"Done. You can close this tab and go back to the terminal.")
        def log_message(self, *x): pass

    srv = http.server.HTTPServer(("127.0.0.1", 0), H)
    redirect = f"http://127.0.0.1:{srv.server_port}/"
    url = AUTH_URL + "?" + urllib.parse.urlencode({
        "client_id": cfg["client_id"], "redirect_uri": redirect, "response_type": "code",
        "scope": SCOPE, "access_type": "offline", "prompt": "consent", "state": state})
    print("Opening Google sign-in. If no browser opens, visit:\n" + url)
    webbrowser.open(url)
    while "code" not in result and "error" not in result:
        srv.handle_request()
    if "error" in result:
        sys.exit("Sign-in failed: " + result["error"])
    tok = post_form(TOKEN_URL, {"code": result["code"], "client_id": cfg["client_id"],
                                "client_secret": cfg["client_secret"], "redirect_uri": redirect,
                                "grant_type": "authorization_code"})
    if "refresh_token" not in tok:
        sys.exit("No refresh token returned: " + json.dumps(tok))
    print("\nSave these three values as environment variables (never commit them):")
    print("YT_CLIENT_ID=" + cfg["client_id"])
    print("YT_CLIENT_SECRET=" + cfg["client_secret"])
    print("YT_REFRESH_TOKEN=" + tok["refresh_token"])


# ---------- run ----------

def access_token():
    try:
        env = {k: os.environ[k] for k in ("YT_CLIENT_ID", "YT_CLIENT_SECRET", "YT_REFRESH_TOKEN")}
    except KeyError as e:
        sys.exit(f"missing environment variable {e}")
    tok = post_form(TOKEN_URL, {"client_id": env["YT_CLIENT_ID"], "client_secret": env["YT_CLIENT_SECRET"],
                                "refresh_token": env["YT_REFRESH_TOKEN"], "grant_type": "refresh_token"})
    return tok["access_token"]


def publish_at(q, item):
    tz = ZoneInfo(q.get("timezone", "America/New_York"))
    hh, mm = map(int, item.get("time", q.get("publish_time", "19:00")).split(":"))
    local = dt.datetime.fromisoformat(item["date"]).replace(hour=hh, minute=mm, tzinfo=tz)
    return local.astimezone(dt.timezone.utc)


def body_for(q, item, when):
    d = q.get("defaults", {})
    desc = item["description"].rstrip()
    if d.get("description_footer"):
        desc += "\n\n" + d["description_footer"]
    tags = item.get("tags") or d.get("tags", [])
    return {
        "snippet": {"title": item["title"][:100], "description": desc[:5000],
                    "tags": tags, "categoryId": item.get("category_id", d.get("category_id", "23")),
                    "defaultLanguage": "en", "defaultAudioLanguage": "en"},
        "status": {"privacyStatus": "private", "publishAt": when.strftime("%Y-%m-%dT%H:%M:%SZ"),
                   "selfDeclaredMadeForKids": False, "containsSyntheticMedia": True,
                   "embeddable": True, "license": "youtube"},
    }


def upload(token, path, body):
    size = os.path.getsize(path)
    req = urllib.request.Request(UPLOAD_URL, data=json.dumps(body).encode(), method="POST", headers={
        "Authorization": "Bearer " + token, "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": "video/mp4", "X-Upload-Content-Length": str(size)})
    with urllib.request.urlopen(req, timeout=60) as r:
        session = r.headers["Location"]
    for attempt in range(5):
        try:
            with open(path, "rb") as f:
                put = urllib.request.Request(session, data=f.read(), method="PUT", headers={
                    "Authorization": "Bearer " + token, "Content-Type": "video/mp4"})
                with urllib.request.urlopen(put, timeout=600) as r:
                    return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code < 500:
                raise RuntimeError(f"upload rejected {e.code}: {e.read().decode()[:500]}")
            time.sleep(2 ** attempt * 5)
        except (urllib.error.URLError, TimeoutError):
            time.sleep(2 ** attempt * 5)
    raise RuntimeError("upload failed after retries")


def cmd_run(a):
    qpath = os.path.abspath(a.queue)
    q = json.load(open(qpath))
    base = os.path.dirname(qpath)
    now = dt.datetime.now(dt.timezone.utc)
    horizon = now + dt.timedelta(days=a.days)
    due = []
    for it in q["items"]:
        if it.get("video_id") or it.get("skip"):
            continue
        when = publish_at(q, it)
        if when <= now + dt.timedelta(minutes=20):
            print(f"SKIP {it['id']}: publish time {when:%Y-%m-%d %H:%M}Z has passed; give it a new date")
            continue
        if when <= horizon:
            due.append((when, it))
    if not due:
        print("Nothing due."); return
    token = None if a.dry_run else access_token()
    for when, it in sorted(due, key=lambda x: x[0]):
        path = os.path.join(base, it["file"])
        if not os.path.exists(path):
            print(f"MISSING {it['id']}: {path}"); continue
        body = body_for(q, it, when)
        if a.dry_run:
            print(f"DRY RUN {it['id']} -> {when:%a %d %b %H:%M}Z  {body['snippet']['title']}")
            continue
        res = upload(token, path, body)
        it["video_id"] = res["id"]
        it["uploaded_at"] = now.strftime("%Y-%m-%dT%H:%M:%SZ")
        tmp = qpath + ".tmp"
        json.dump(q, open(tmp, "w"), indent=2, ensure_ascii=False)
        os.replace(tmp, qpath)
        print(f"UPLOADED {it['id']} -> https://youtu.be/{res['id']} (publishes {when:%a %d %b %H:%M}Z)")
        if it.get("pinned_comment"):
            print(f"  pin by hand: {it['pinned_comment']}")


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("auth"); s.add_argument("--client-secret", required=True)
    s = sub.add_parser("run"); s.add_argument("--queue", required=True)
    s.add_argument("--days", type=int, default=8); s.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()
    {"auth": cmd_auth, "run": cmd_run}[a.cmd](a)


if __name__ == "__main__":
    main()
