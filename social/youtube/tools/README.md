# YouTube Shorts tools

- `make_youtube_cuts.py` turns a TikTok or Instagram render into a YouTube cut: it swaps the "QUIZ IN BIO" end card and logo-card pill for "QUIZ LINK ON OUR CHANNEL", with timings detected from each video. Needs ffmpeg, numpy and Pillow; fonts are in `fonts/`.
- `youtube_upload.py` uploads and schedules Shorts from a queue file through the YouTube Data API (standard library only). The live queue and the cut videos are in the project files under `YouTube/`.

## One-time Google setup (owner)

1. In Google Cloud Console, create a new project, for example "Rise Not Fall uploader".
2. APIs & Services → Library → enable **YouTube Data API v3**.
3. Google Auth Platform (OAuth consent screen): External, app name "Rise Not Fall uploader", support email, home page `https://risenotfall.com`, privacy policy `https://risenotfall.com/privacy`, terms `https://risenotfall.com/terms`. Add the scope `https://www.googleapis.com/auth/youtube.upload`. Then **Publish app** (In production). In Testing mode the refresh token expires after 7 days.
4. Clients → Create client → **Desktop app**. Download the JSON as `client_secret.json`.
5. On your computer: `python3 youtube_upload.py auth --client-secret client_secret.json`. Sign in with the account that manages @rise.notfall, pick that channel, and click through the "unverified app" warning (it's your own app). It prints `YT_CLIENT_ID`, `YT_CLIENT_SECRET` and `YT_REFRESH_TOKEN`.
6. Save those three as environment variables where the uploader runs. Never commit them.
7. Submit the **YouTube API Services audit** form: https://support.google.com/youtube/contact/yt_api_form. Until it's approved, every API upload is locked as private.

## Weekly use

```
python3 youtube_upload.py run --queue "/mnt/project-files/YouTube/queue.json" --dry-run   # check
python3 youtube_upload.py run --queue "/mnt/project-files/YouTube/queue.json"             # upload and schedule
```

Each video is uploaded as private with `publishAt`, so YouTube publishes it at the scheduled time (7 pm US Eastern by default), with the AI disclosure (`containsSyntheticMedia`) set. Pinned comments are posted by hand.
