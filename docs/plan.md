# Rise Not Fall: quiz, content and tracking plan (v1)

Status: **approved by the owner**, 2026-12-14 (with the changes below). Built on `BRIEF.md` and `docs/research.md`. Nothing here is built yet.

---

## 1. How the site works, in one picture

```
Social post (TikTok / IG / FB / Reddit / Quora / YouTube)
   └─▶ Quiz landing page made for that audience (real HTML content, crawlable)
          └─▶ Interactive quiz (answers stay in the browser)
                 └─▶ Result page: archetype + plain explanation
                        ├─▶ 2–3 matched providers  ──▶ /go/<provider> (tracked) ──▶ affiliate offer
                        └─▶ Free plan by email (after the matches, never before)
```

The homepage is the **link hub** for bios ("link in bio"). It routes to every quiz, the comparison and the socials.

---

## 2. The quizzes

All questions and scoring are **our own** (no licensed instruments). Results are general information, not a diagnosis. Each quiz has:
- a **landing page** with 300–600 words of useful, crawlable content around it;
- the **interactive quiz** in the blue full-screen style;
- **one static page per result type**, which is shareable and crawlable.

Medical screening (nitrates, heart conditions and so on) is done by the providers' clinicians during their consultation, so the quizzes don't include a safety screen. Results carry the standard short disclaimer only (section 7).

### Quiz 1: "Physical or mental?" (the flagship)
- **For:** men worried something is wrong, all ages. **Channels:** TikTok, Reddit, Facebook, Quora.
- **Length:** 7 questions, about 2 minutes. **URL:** `/quiz/physical-or-mental`
- **Questions (draft):**
  1. Age range
  2. When does it happen? (only with a partner / also alone / every time)
  3. Morning or night erections? (most days / sometimes / rarely / haven't noticed)
  4. How did it start? (suddenly / gradually / always been like this)
  5. Situations that make it worse (new partner, stress, alcohol, after lots of porn, tiredness, none)
  6. Health factors (high blood pressure, diabetes, heart issues, smoking, overweight, none)
  7. Medicines (antidepressants, blood pressure meds, hair-loss meds, none, not sure)
- **Results (archetypes):**

  | Result | Signal | Message | Matches |
  |---|---|---|---|
  | **The Overthinker** | Situational, alone OK, morning OK, sudden | "Your body works; pressure gets in first." | BlueChew (cheap, as-needed), Hims (generic sildenafil) |
  | **The Flow Check** | Gradual, every time, health factors | "Likely physical. Very treatable, and worth a check-up, because ED can be an early heart signal." | Hims (FDA-approved generics, daily tadalafil), BlueChew |
  | **Mixed Signals** | Some of both | "Both are at play, which is the most common picture." | Hims, BlueChew, Rugiet |
  | **All Systems Go** | No real issue | "Sounds normal. Want an extra edge?" | BlueChew, Rugiet, Hims (performance-oriented picks), plus a link to Quiz 2 |

- **Email offer:** "The 7-day confidence reset" (Overthinker), "What to ask your doctor" (Flow Check).

### Quiz 2: "Your performance profile" (social-first, shareable)
- **For:** younger men wanting more, no real problem. **Channels:** TikTok, Instagram, YouTube.
- **Length:** 6 questions, about 90 seconds. **URL:** `/quiz/performance`
- **Questions (draft):**
  1. What would you upgrade first? (lasting longer / firmer / confidence / faster recovery)
  2. Confidence before sex (slider 1–10)
  3. Planned or spontaneous? (mostly planned / mostly spontaneous / both)
  4. How often? (weekly or less / a few times a week / most days)
  5. Format preference (chewable, dissolving, tablet, no preference)
  6. Budget per month (under $40 / $40–100 / $100+ / not sure)
- **Results (archetypes):**

  | Result | Profile | Matches |
  |---|---|---|
  | **The Sprinter** | Wants to last longer | Rugiet (Go Long for timing), BlueChew |
  | **The Weekend Warrior** | Spontaneous, long window | Hims tadalafil, BlueChew TAD |
  | **The Maximizer** | Wants the strongest, fastest | Rugiet Ready, MEDVi Quad, BraveRx |
  | **The Overthinker** | Low confidence | BlueChew + link to Quiz 3 |
  | **The Daily Driver** | High frequency | Hims daily tadalafil, BraveRx daily |

- **Email offer:** "The [archetype] playbook", 5 short emails.

### Quiz 3: "Beat the nerves" (performance anxiety)
- **For:** anxious men, new partners, dating. **Channels:** Reddit, Instagram, Quora.
- **Length:** 8 questions, about 3 minutes. **URL:** `/quiz/performance-anxiety`
- **Results:** anxiety type, each with 3 practical techniques shown right away:
  - **The Spectator:** watching yourself instead of being present.
  - **The Pressure Cooker:** expectations, from yourself or a partner.
  - **The New-Partner Nerves.**
  - **The Bad-Night Loop:** one bad night feeding the next.
- **Matches:** shown lower and softer: "Some men use an as-needed option as a safety net while they work on the head side" (BlueChew, Hims).
- **Email offer:** "7-day confidence reset". This is the **best newsletter builder**, so the email ask carries more weight here.

### Quiz 4: "Which service fits me?" (the money quiz)
- **For:** ready-to-buy and comparing. **Channels:** Facebook, YouTube, Quora, the hub, end of the other quizzes.
- **Length:** 6 questions, about 1 minute. **URL:** `/quiz/find-your-match`
- **Questions:**
  1. As-needed or daily?
  2. Format (tablet, chewable, dissolving, no preference)
  3. FDA-approved generic only, or open to compounded blends? (with a one-line explanation)
  4. Budget per month
  5. What matters most (lowest price / fastest onset / ongoing doctor chat / strongest option)
  6. Also want help lasting longer? (yes / no)
- **Result:** top 3 providers ranked by our published scoring (see `/how-we-rank`), each with "why it fits you", per-dose price range, "last checked" date, and a tracked button.

---

## 3. Pages (v1 site map)

| Page | Purpose | Notes |
|---|---|---|
| `/` | **Link hub** (design C) | Quizzes, compare, top questions, socials, newsletter |
| `/quiz/physical-or-mental` + 4 result pages | Flagship quiz | |
| `/quiz/performance` + 5 result pages | Social quiz | |
| `/quiz/performance-anxiety` + 4 result pages | Anxiety and newsletter | |
| `/quiz/find-your-match` | Money quiz | Result is dynamic (no separate pages) |
| `/compare` | All providers side by side | Prices with dates, FDA-approved vs compounded column |
| `/providers/bluechew`, `/hims`, `/rugiet`, `/braverx`, `/medvi-quad` | Honest provider pages | What it is, who it suits, price, how sign-up works, pros/cons |
| `/guides/is-ed-physical-or-mental` | Core question | Links to Quiz 1 |
| `/guides/ed-in-young-men` | Core question | |
| `/guides/how-is-ed-treated` | Core question | Treatments overview, not sales |
| `/guides/performance-anxiety` | Core question | Links to Quiz 3 |
| `/guides/sildenafil-vs-tadalafil` | High-intent | |
| `/guides/compounded-vs-fda-approved` | Our differentiator | Nobody explains this well |
| `/how-we-rank` | Trust | Our scoring, and how we earn |
| `/about`, `/contact`, `/privacy`, `/terms`, `/affiliate-disclosure` | Required | Need business name and email from owner |

**Guides without a medical reviewer:** written from primary sources (NIDDK, AUA, peer-reviewed studies), with sources listed on the page. No "reviewed by" claims. Structured data uses `Article`, not `MedicalWebPage`.

---

## 4. Providers and matching data

One file, `public/data/providers.json`, drives the quizzes, compare page and provider pages. Per provider:
- products;
- actives;
- format;
- FDA status;
- dosing (as-needed or daily);
- price range per dose and per month, with checked date;
- onset claims, attributed to the provider;
- PE option;
- ongoing support;
- tags used for matching.

Launch partners: BlueChew, Hims, Rugiet, BraveRx, MEDVi Quad. Others (Ro, Rex MD, Lemonaid, Mango Rx) can be added later just by adding data.

**Ranking rule:** quiz fit first. Commission never changes order. Sponsored labels on every affiliate button.

---

## 5. Tracking (every click attributable)

1. **Entry:** each social link uses a short source tag, e.g. `risenotfall.com/quiz/performance?s=tt` (tt = TikTok, ig, fb, rd = Reddit, qa = Quora, yt). The tag is remembered for the visit (session storage, no cookie).
2. **Every affiliate button** goes to our own redirect, for example:
   `risenotfall.com/go/bluechew?q=performance&r=sprinter&p=result-top&s=tt`
3. **The Worker** looks up BlueChew's network link and appends sub-IDs in that network's format:

   | Sub-ID | Meaning | Example |
   |---|---|---|
   | sub1 | Channel | `tt` |
   | sub2 | Quiz | `performance` |
   | sub3 | Result | `sprinter` |
   | sub4 | Placement | `result-top` |
   | sub5 | Random click ID (no personal data) | `k3f9x2` |

   The network formats are Everflow `sub1–sub5` and Katalys `sub_id 1–5`. Each provider's base link is stored once in a config file.
4. **We count clicks** in D1, aggregated by day × provider × channel × quiz × result × placement. No IP addresses and no personal data.
5. **Sales** come back in Katalys/Everflow reports, broken down by the same sub-IDs. Later, a postback can write conversions into D1 for one combined dashboard.
6. **Funnel stats:** quiz started, completed, result viewed, clicked, subscribed. These are counted the same anonymous way, plus Cloudflare Web Analytics (cookie-less) for page views.

**Needed from owner:** the base tracking link per provider and network.

---

## 6. Newsletter

- **Segments** (tagged by quiz and result):
  - **Confidence** (anxiety, situational ED)
  - **Performance** (Quiz 2 archetypes)
  - **Straight Talk 40+** (physical-signal results)
  - **General**
- **Lead magnets:** 7-day confidence reset; archetype playbooks; "what to ask your doctor" checklist.
- **Content rule:** educational emails that link to **our pages**, not straight to offers. This keeps us within email providers' rules and keeps the disclosure on the site.
- **Stack:**
  - Subscribers in D1, with double opt-in, consent timestamp and one-click unsubscribe.
  - Sending through Amazon SES (needs an AWS account; owner sets up, I wire it).
- **Placement:** after provider matches on result pages; on the hub; at the end of guides. Never a pop-up before the result.

---

## 7. Copy rules (summary)

- Compounded products are always called compounded, never "generic Viagra/Cialis", "FDA-approved" or "the same as" a brand.
- Prices are shown as ranges with a "last checked" date.
- Standard short disclaimer in the footer of every quiz, result and provider block: "General information, not medical advice. Prescription treatment requires a licensed clinician's approval."
- Affiliate disclosure near every set of offers, plus the full disclosure page.
- Tone: direct, warm, a bit cheeky (design C), never shaming, never sexual or explicit.

---

## 8. Build order

**Phase 1: core money path** (first build)
1. Site style in code: fonts, colours, components from design C.
2. Homepage link hub.
3. Quiz engine (one reusable engine, quizzes defined as data).
4. Quiz 4 "Which service fits me?" and Quiz 1 "Physical or mental?" with result pages.
5. `providers.json` + `/compare` + `/how-we-rank`.
6. `/go/` tracked redirects + click counting.
7. Legal pages (placeholders until business name and email arrive).

**Phase 2: social growth**
1. Quiz 2 "Performance profile".
2. Quiz 3 "Beat the nerves".
3. Provider pages and the 6 guides.
4. Email capture + D1 list + SES sending (once AWS is set up). **Built 2026-12-14**: see `docs/newsletter.md`; waiting on the owner's AWS setup.

**Phase 3: grow**
- Funnel dashboard.
- More comparisons ("BlueChew vs Hims").
- More partners.
- Forum (v2).

---

**Rule: every quiz result leads to affiliate matches.** No result ends without provider options.

**Rule: result screens have no "Share" or "Retake" buttons** (owner, 2026-12-15). Result pages keep their own URL and social preview image, so a link to a result still looks good when people post it themselves.

## 9. Open items for the owner

1. Base affiliate tracking links per provider (Katalys / Everflow).
2. Business name and contact email for legal pages.
3. Social handles.
4. ~~Amazon SES~~ **Approved.** Sending is built; owner sets up AWS following `docs/newsletter.md`, and postal address for the newsletter footer added 2026-12-15 (Scalogik LLC, Buffalo, WY). SES production access requested 2026-12-15.
5. Confirm launch partners: BlueChew, Hims, Rugiet, BraveRx, MEDVi Quad. Add others?
