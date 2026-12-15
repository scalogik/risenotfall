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
