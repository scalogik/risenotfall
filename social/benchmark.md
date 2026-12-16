# Video model benchmark: round 1 (2026-12-15)

Same 3 scripts on each model: image-to-video from our keyframes, 9:16, 720p, 8 s, native audio, seed 7, via OpenRouter `POST /api/v1/videos`. Prompts: `social/pipeline/prompts/v_*.txt`. Scripts: `social/pipeline/gen_video.py`.

| Script | Character | First frame | Line |
|---|---|---|---|
| S1 | Theo | `theo_phone` | "She left me on read. Four hours. I've drafted eleven apologies." |
| S2 | Ray | `ray_deadpan` | "Your podcast guy has never met a woman." + sip |
| S3 | Nina | `nina_deadpan` | "Nobody noticed. He's still apologizing." + raised eyebrow |

## Results (visual review by Claude; voice and lip-sync to be judged by the owner)

| Model | $/8 s clip (actual) | Render time | Face consistency | Acting | Problems seen | Usable (visual) | $/usable clip |
|---|---|---|---|---|---|---|---|
| Grok Imagine Video 1.5 Lite | 0.25 | 25–44 s | High | Subtle, a bit flat | None | 3/3 | **0.25** |
| Veo 3.1 Lite | 0.40 | ~65 s | High | Very expressive | Theo's phone disappears in the last second | 3/3 (trim end) | **0.40** |
| Wan 3.0 | 0.48 | ~150 s | High | Natural, moderate | None | 3/3 | 0.48 |
| HappyHorse 1.1 | 0.79 | ~150 s | Medium | Expressive | Ray's face and glasses shift at the end; Nina's hair clip jumps sides | 1/3 | 2.37 |
| Veo 3.1 Fast | 0.80 | ~75 s | High | Most expressive | None | 3/3 | 0.80 |
| Seedance 2.0 Fast | — | — | — | — | Provider blocks photoreal faces it didn't make; a Seedream remake of our frames was also refused | 0/3 | excluded |

Stylized 3D test (S1 on Grok Lite and Veo Lite): both clean and consistent. Photoreal stays the default.

## Recommendation (pending the owner's listen)

- **Volume tier: Veo 3.1 Lite** ($0.05/s): best acting per dollar. **Grok Lite** ($0.03/s) for quiet deadpan beats (Ray, Nina).
- **Hero tier: Veo 3.1 Fast** ($0.10/s) for episodes we expect to push.
- A 20 s video ≈ 2–3 clips: about $0.60 (Grok Lite), $1.00 (Veo Lite), $2.00 (Veo Fast), before retries.

## Spend

Total on the key after round 1: $10.35 (images $1.54, video $8.81).

# Round 2: full video "Theo Overthinks: 'k'" (2026-12-15)

Same 3 shots (8 + 8 + 6 s) per model, edited with `social/pipeline/assemble.py` (hook text 0–2.6 s, captions, end card, -14 LUFS). Specs: `social/pipeline/specs/theo_k_*.json`.

| Model | Shots | Cost | Problems | Final length |
|---|---|---|---|---|
| Veo 3.1 Fast | 3 + 1 redo | $3.00 | Shot 2 first take: single-finger count with the back of the hand reads as a middle finger. Redone with "palm facing camera, index finger first". | 23.2 s |
| HappyWan | 3 | $2.20 | None seen; slow (about 6 min per shot) | 22.7 s |
| Seedance 2.5 | 0 | $0 | Refused the Seedream-made Theo frame (realistic-face filter). Not pursued. | — |

**QC rule added:** zoom into every hand gesture before publishing. A model counting on its fingers can produce a single raised middle finger.

Round 2 total: $5.30 (incl. 2 Seedream frames $0.09, transcription $0.01).

# Round 3: full video "We don't remember your bad night" (Nina C, 2026-12-15)

3 shots × 8 s per model. End card lists the 4 "Beat the nerves" archetypes (quiz is 8 questions, 3 min per the site). Specs: `social/pipeline/specs/nina_badnight_*.json`.

| Model | Cost | Problems | Status |
|---|---|---|---|
| HappyWan | $2.40 | None seen; gestures clean (palm-forward count) | Done, 26.0 s |
| Veo 3.1 Fast | $3.20 (incl. 1 redo) | Shot 1 first take had garbled fake subtitles burned in, despite "no subtitles". Redo with `n_shot1b.txt` ("dialogue is audio only, no on-screen text of any kind") came out clean. Gestures clean. | Done, 25.2 s |

**QC rules added:** check every shot for burned-in text (Veo can invent subtitles when the prompt contains dialogue). Video jobs need headroom on the key: OpenRouter refused an $0.80 job with $4.55 left, apparently reserving more up front.

**Caption check:** all shots in rounds 2 and 3 were transcribed with `qwen/qwen3.8-omni-flash` (`social/pipeline/transcribe.py`, about $0.0001 per clip; the Gemini models returned 502s). Every line matched the script.

# Round 4: Nina v2, HappyWan single take (2026-12-15)

One 25 s HappyWan take from `nina_deadpan` (`prompts/n_v2_single.txt`), $2.50, about 17 min to render. Same face, set, light and voice throughout; no burned-in text; words matched the script exactly; counting gesture clean.

Edit (`specs/nina_badnight_v2_happywan.json`, `assemble.py`): cut at the natural pauses into 9 pieces with alternating zoom (1.0 / 1.08 / 1.15–1.2 punch-ins with a synthesised whoosh on "You do.", "a cold plunge", "Which one are you?"); hook shows only "We don't remember / your bad night." so "You do." lands as a surprise; the archetype panel pops in over her final look (pop per item); 1.2 s logo card. 24.3 s, -14.4 LUFS.

**Recommended default for deadpan characters (Nina, Ray): one HappyWan take of the whole script + this edit.** About $2.50 per finished video. Render overnight in batches.

# Week 51 production (2026-12-16)

9 HappyWan single takes (10–28 s) + 1 new keyframe (`theo_podcast`): $16.54, all 9 usable first time (no redos). Every take: same face/set/voice, no burned-in text, words matched the script (Nina said "talk" instead of "talked"; captions follow the audio), gestures clean (index-first counting, palm forward).

New tooling: `align.py` (speech runs between pauses, each transcribed separately: exact cut points for ~$0.0001 a run), `make_exports.py` (TikTok / Instagram A / Instagram B / YouTube from one edit), `assemble.py` (shot cache, end holds, tags, lime archetype highlight, share line). 28 exports, 215 MB, -13.8 to -14.5 LUFS, 21–26 s.

**QC catch:** a CTA panel at y=760 covers faces that sit low in frame (Theo on the sofa). Start the CTA on a shot where the face is high, or hold the last frame.

# Week 52 test batch: ED-forward (2026-12-16)

3 HappyWan single takes (24 s, 24 s, 25 s) + 1 new keyframe (`theo_helpdesk`) + transcripts: **$7.34** (quote ≈ $7.10, cap $9.50). All 3 usable first time, so **$2.45 per usable video**. Same face, set and voice throughout; no burned-in text (Theo's monitors checked at full size); every word matched the script; no hand gestures to worry about (mug, keyboard, crossed arms).

- **Pace check before rendering:** words per second from week 51 (Ray 1.7–2.0, Theo 2.2, Nina 1.7–2.4) set the take lengths; two scripts lost a few words to fit (see `scripts/2026-W52.md`).
- **Keyframe framing:** the model put Theo's face lower than asked, so the keyframe was cropped to a higher 9:16 window. A tiny monitor-bezel brand mark was painted out.
- **End panel vs face:** Nina leans forward, so her chin sits near y 790; her panel moved to y 820 (Instagram) and 830 (YouTube). Ray's panel sits at 790 on every platform. Check each new keyframe's chin line before choosing `panel_y`.
- **New editor features:** `preset: "v2"` end cards (Physical-or-mental quiz), per-video `cta_overrides`, a tier board (`board`) with pop-in rows and a lime highlight, and `"skip": ["tt"]` on a shot to cut an R2 beat from the TikTok version.
- 10 exports, 76 MB, −14.2 to −14.3 LUFS, 23.9–24.2 s.
