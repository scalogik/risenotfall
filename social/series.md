# Rise Not Fall: series and multi-platform strategy

**Version 2, 2026-12-16.** Owner direction: the videos exist to sell the end of the funnel, ED solutions through affiliate links, so the comedy is about ED (puns, references, jokes), not only dating nerves. Read with `characters.md` (cast and rules), `hooks.md` (hook and punchline bank) and `scripts/` (weekly scripts). Accounts: TikTok **@risenotfall**, Instagram **@rise.not.fall**, YouTube **@rise.notfall**.

## 1. The rule behind everything

**The video sells the quiz. The site sells the solution.** Each video makes ED funny, normal and fixable, then sends people to a free quiz. Quiz results compare providers, with disclosures, and send clicks through `/go/`. Videos never name or show a product, drug or provider.

| Step | Job of the video | Number to watch |
|---|---|---|
| 1. Stop the scroll | ED-coded hook, ≤8 words, spoken from frame 0 | Completion / viewed vs swiped away |
| 2. "That's me" | The joke lands on the excuse, the pride, the 3am search, the silence | Shares, sends, comments |
| 3. "It's fixable" | One beat: it happens, it's common, it's fixable | Profile and channel visits |
| 4. Quiz | End card: "Physical or mental?" free 2-min quiz | Quiz starts by channel (`funnel_counts`) |
| 5. Affiliate click | Result page → provider → `/go/` | Clicks by channel (`click_counts`) |

**One bio link on all three platforms:** `https://risenotfall.com/quiz/physical-or-mental?s=tt` (`?s=ig` and `?s=yt` on the others). It is the ED quiz ("Is ED physical or mental?"), its four result pages link to providers, and a "Skip to service matching" button next to the start button opens the 1-minute "Which service fits me?" quiz for people who already know. Switch the bio links the day the first ED video posts; W51 videos keep their current links until then.

**Revenue blocker:** every `link` in `src/affiliates.js` is still `null`, so `/go/` sends people to providers untracked and unpaid. Add the BlueChew link (Katalys or EverFlow) and the others before the ED videos go out.

## 2. The innuendo ladder

| Rung | What it covers | Examples | TikTok | Instagram | YouTube |
|---|---|---|---|---|---|
| **R1: the condition, in code** | Function metaphors; jokes about the excuse, the pride, the search history, the silence; the brand line | "stalls", "won't boot", "buffering", "low battery", "software or hardware", "tune-up", "asking for a friend", "Rise. Not fall." | ✅ | ✅ | ✅ |
| **R2: the moment, double meaning** | Up / down / hard / stand / drop puns; anything that places it in a night, a date or a partner's view of it | "high pressure, then a sudden drop", "stock just dropped", "rise to the occasion", "it happened once", "'this never happens'" | ❌ (cut) | ✅ | ✅ |
| **R3: never** | Platform killers and legal risk | Explicit words, body parts, bedrooms, suggestive poses or props, 🍆 🍑 💦, products, drug names or "blue pill" winks, cure or timing claims, doctors, health statistics | ❌ | ❌ | ❌ |

**Why TikTok gets R1 only, for now.** TikTok allows sexual-health education, but sexually suggestive content (including allusions to adult sexual activity) is kept out of the For You feed, and an account that keeps posting ineligible content can lose For You eligibility as a whole and become harder to find in search. BlueChew's own TikTok uses bedroom jokes and still gets millions of views (see `playbook.md`), so R2 may well work there, but a brand-new account has no track record to absorb a strike. Revisit after four clean weeks: one R2 video at a time, checked first with TikTok Studio's Content Check if the account has it.

**Why Instagram and YouTube get R2.** Spoken double meanings over non-suggestive visuals are normal for comedy there. Instagram's recommendation standard is stricter than its community rules, so visuals stay clean and nothing is sold in the video: Meta demotes posts that sell products or services with health claims.

**How R2 lives next to TikTok.** Each script puts its R2 line in its own beat (usually second to last). The TikTok export cuts that beat; Instagram and YouTube keep it. Formats that are R2 all the way through (Excuse Tier List, Market Update, The Forecast) go to Instagram and YouTube only.

**When paid ads unpark:** only R1 cuts can run. TikTok ads ban sexually suggestive text or audio; Meta allows ED ads only with a health focus (not pleasure or enhancement), aimed at people 18 and over.

## 3. Writing rules for ED comedy

1. **Punch at the dodge, never the body.** The joke is the excuse, the pride, the 3am incognito search, the silence.
2. **One "it's fixable" beat per video**: "it happens", "every engine stalls eventually", "a correction, not a crash". No numbers or health facts in videos: the site carries the sourced facts.
3. **The CTA is a punchline**: "You don't junk the truck. You find out why." → quiz.
4. **Sign off on the brand**: every video ends on the spoken line "Rise. Not fall."
5. **Hooks**: ≤8 words. Confession, contrarian claim, share prompt or a format label ("Ticket #1", "Breaking", "Tonight's forecast").
6. **TikTok text stays coded**: no "ED" in on-screen text, captions or hashtags. Instagram captions may name it once; YouTube titles name it for search ("ED after 50: …").
7. **It's a quiz**, never a diagnosis, a diagnostic or a test.
8. **Comment filters on** (Instagram Hidden Words, TikTok keyword filter, YouTube "hold potentially inappropriate comments"). ED comment sections attract explicit replies.

## 4. Series (v2)

| Code | Series | Cast | Mechanic | Rung | Platforms | End-card framing |
|---|---|---|---|---|---|---|
| S7 | **Ray's Garage** | Ray | Mechanic wisdom: stalls, tune-ups, "you don't junk the truck" | R1 | All | Physical or mental? |
| S12 | **Theo's Helpdesk** | Theo | IT support for "the system": software (mental) or hardware (physical)? | R1 | All | Software or hardware? |
| S1 | **Theo Overthinks** | Theo | One bad Tuesday → 400 forum posts, incognito tabs at 3am | R1 | All (TikTok lead) | Overthinker? |
| S11 | **It Happens** | Nina | Partner side: it happening isn't the problem, going quiet is | R1 (R2 beat cut on TikTok) | All (Instagram lead) | Which one is he? |
| S4 | **The Grindset Hour** | Theo hosts, Ray reacts | Podcast-bro rules vs Ray: "asking for help is the comeback" | R1 | All | Already know? Skip to your match |
| S10 | **Excuse Tier List** | Nina | Ranks men's excuses S to F; S tier is "I'll look into it", and then he does | R2 | Instagram, YouTube | Which one is he? |
| S9 | **Market Update** | Ray | Deadpan stock report: "a correction, not a crash" | R2 | Instagram, YouTube | Physical or mental? |
| S8 | **The Forecast** | Nina | Weather report: high pressure, a sudden drop, looking up by the weekend | R2 | Instagram, YouTube | Physical or mental? |

Paused as lead formats: S2 Ask Ray (returns once real comments arrive), S3 What She Noticed, S5 Which One Are You?, S6 Same Date Two Reviews. Leftover W51 videos fill TikTok's days off.

**Weekly mix, 7 renders:** 4 R1 (all platforms) + 1 bridge (Grindset Hour or Ray's Garage → "skip to your match") + 2 R2 (Instagram and YouTube). TikTok posts the 5 R1 videos plus a W51 filler while they last.

## 5. Platform cards

| | TikTok @risenotfall | Instagram Reels @rise.not.fall | YouTube Shorts @rise.notfall |
|---|---|---|---|
| **Who's there (US)** | 43% of women vs 31% of men use it (Pew 2026); younger | 8 in 10 adults aged 18–29 (Pew 2025); couples; people who send Reels to partners | 85% of men, 83% of women (Pew 2026); a majority in every age group: our **older men** |
| **What ranking rewards** | Watch time and completion, then shares and saves, then comments | Watch time, likes per reach and **sends per reach**. Originals win | **Viewed vs swiped away**, then average % viewed. Titles help in search |
| **Rungs** | R1 only | R1 + R2 | R1 + R2 |
| **Lead series** | Theo Overthinks, Theo's Helpdesk, Ray's Garage | It Happens, Excuse Tier List, The Forecast | Ray's Garage, Market Update, Theo's Helpdesk |
| **Hook style** | Confession or format label, spoken from frame 0 | Share prompt ("Send this to the man who's 'just tired'") or the R2 line | Format label on screen + a search title that names the topic |
| **End card** | "Which one are you? 👇" · Overthinker · Flow Check · Mixed Signals · "Physical or mental?" free 2-min quiz · QUIZ IN BIO | "Which one is he?" · same three · "Send this to him 📩" · LINK IN BIO | "Physical or mental?" free 2-min quiz · QUIZ LINK ON OUR CHANNEL |
| **Text and tags** | Coded only. #menshealth #relationships #comedy + 1 topical | Caption may name ED once. #menshealth #couples #relationships | Title names the topic. 2–3 tags |
| **Links** | Bio link | Bio link | Channel link (Shorts description and comment links aren't clickable) + Related video link to our best Short |
| **Metric** | Completion, shares | Sends per reach | Viewed vs swiped away |

## 6. One render, three platform cuts

Each video is rendered once. `social/pipeline/make_exports.py` makes the three versions, which differ only in:

- the on-screen hook text (first 2–3 s),
- the end card (quiz line, archetypes, CTA),
- safe-zone placement (YouTube's CTA panel sits higher),
- **the R2 beat, cut from the TikTok version**,
- caption, title, hashtags and pinned comment (typed at upload).

Upload each platform's own MP4. Never download from one platform and re-upload to another. AI label on everywhere.

Before the next render: update the export presets to the v2 end cards, and add a per-spec "cut for TikTok" beat range.

## 7. Weekly rhythm

- One video a day per platform, same time each day. Start in the US evening; adjust from analytics.
- Instagram: post hook A as a Trial Reel (shown to non-followers first); if it gets few sends after about 48 h, try hook B as a new trial. Never both at once: near-duplicates get de-ranked.
- Every Monday: log completion or average % viewed, shares or sends, comments and profile or channel visits per video, plus quiz starts and `/go/` clicks by channel, in `winners.md`. Double down on the series that drive clicks, not views.

## 8. Automating posting safely

**Now, posting by hand:** schedule a week at a time in each app's own scheduler. Free, zero risk.

**Later: Upload-Post API.** It posts through each platform's official, approved integration, sets each platform's AI label (TikTok `is_aigc`, Instagram `is_ai_generated`, YouTube `containsSyntheticMedia`, Facebook Reels `facebook_is_ai_generated`), takes a `scheduled_date` and supports Instagram Trial Reels. About $24 a month; the free plan excludes TikTok. It can also read comments, which helps pick real questions for Ask Ray.

**Weekly flow:** I render, check and queue 7 days × 3 platforms with AI labels on → **you review the queue and pull anything you don't like** → posts go out daily.

**Why the review step matters:** TikTok requires that the account owner know and control what gets posted and consent to each upload, and it warns that breaking its posting rules can mean deleted content or disabled accounts.

**Never:**
- our own uploader on TikTok's or YouTube's API: unaudited TikTok apps can only post privately, and TikTok's audit rejects "a utility tool to help upload contents to the account(s) you or your team manages"; unverified YouTube API projects also upload as private;
- browser bots, phone farms, or tools that ask for passwords;
- automated likes, follows, comments or DMs (replies stay human);
- more than one post a day per platform (TikTok's API also enforces a daily cap), or identical captions everywhere.

**Monday health check:** TikTok Account Check (audits the last 30 posts), Instagram Account Status, YouTube Studio. Appeal any "ineligible" post from its analytics.

Later, a Facebook Page is worth testing for the 45+ audience: Upload-Post can post the same Reel there with the AI label.

## Sources (checked 2026-12-16)

- Pew Research Center, social media fact sheet (2026 survey): https://www.pewresearch.org/internet/fact-sheet/social-media/ · Americans' Social Media Use 2025: https://www.pewresearch.org/internet/2025/11/20/americans-social-media-use-2025/
- TikTok For You feed eligibility: https://www.tiktok.com/community-guidelines/en/fyf-standards · account-level ineligibility and search: https://www.tiktok.com/community-guidelines/en/accounts-features · repeated borderline content: https://www.yahoo.com/tech/tiktok-block-users-feed-repeatedly-155549425.html · Account Check (last 30 posts): https://newsroom.tiktok.com/en-us/cgupdate · https://www.aol.com/tiktok-start-banning-problematic-content-014504565.html · Content Check Lite: https://www.engadget.com/social-media/tiktok-content-check-tells-creators-if-their-videos-will-be-blocked-from-for-you-pages-110015168.html · sex education allowed (as quoted by ISD): https://www.isdglobal.org/wp-content/uploads/2025/01/Off-Limits-Sexual-violence-on-TikTok.pdf
- TikTok Content Posting API: https://developers.tiktok.com/doc/content-sharing-guidelines · daily cap: https://developers.tiktok.com/docs/en/content-posting-api-reference-direct-post · unaudited clients post privately: https://docs.postiz.com/providers/tiktok.md
- Instagram recommendations: https://help.instagram.com/313829416281232 · https://help.instagram.com/1055538028699165 · Meta health-commerce demotion: https://transparency.meta.com/features/approach-to-ranking/content-distribution-guidelines/sensationalist-health-content-commercial-health-posts
- Ads (for later): Meta adult products and ED: https://transparency.meta.com/policies/ad-standards/content-specific-restrictions/adult-products-or-services · TikTok ads adult content: https://ads.tiktok.com/resources/help/article/tiktok-ads-policy-adult-content
- Ranking: https://blog.hootsuite.com/tiktok-algorithm/ · https://buffer.com/resources/instagram-algorithms/ · https://sproutsocial.com/insights/instagram-algorithm/ · https://vidiq.com/blog/post/youtube-shorts-algorithm/ · YouTube links: https://support.google.com/youtube/answer/13748639 · related video: https://support.google.com/youtube/answer/14075157
- Upload-Post: https://www.upload-post.com/social-media-api · https://www.upload-post.com/llms-full.txt · https://docs.upload-post.com/introduction/ · https://docs.upload-post.com/guides/ai-content-labeling · https://www.upload-post.com/pricing-comparison
