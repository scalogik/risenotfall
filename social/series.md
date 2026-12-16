# Rise Not Fall: series and multi-platform strategy

Version 1, 2026-12-16. Organic only (paid ads parked). Read with `characters.md` (cast and locked rules) and `playbook.md` (research). Accounts: TikTok **@risenotfall**, Instagram **@rise.not.fall**, YouTube **@rise.notfall**.

## One render, three platform cuts

Every video is rendered once. `social/pipeline/assemble.py` then exports three versions that differ only in:

- the on-screen hook text (first 2–3 s),
- the end card: which quiz, which archetypes, which CTA,
- safe-zone placement (YouTube's title area sits higher, so the CTA panel moves up),
- caption, title, hashtags and pinned comment (typed at upload).

Upload each platform's own MP4 natively. Never download from one platform and re-upload to another. Turn the AI label on everywhere.

## Platform cards

| | TikTok @risenotfall | Instagram Reels @rise.not.fall | YouTube Shorts @rise.notfall |
|---|---|---|---|
| **Who's there (US)** | 43% of women vs 31% of men use it (Pew 2026); younger | 8 in 10 adults aged 18–29 (Pew 2025); couples; people who send Reels to partners | 85% of men, 83% of women (Pew 2026); a majority in every age group: our **older men** |
| **What ranking rewards** | Watch time and completion first, then shares and saves, then comments. Search matters: say the keywords, show them, write them | Watch time, likes per reach and **sends per reach** (DM shares, the big lever for non-followers). Originals win; watermarked or near-duplicate uploads lose reach | **Viewed vs swiped away**, then average % viewed. Titles help in search |
| **Lead characters** | Theo and Nina (dating, texting, overthinking); Ray as the counterpoint | Nina (partner view) and couple formats | Ray (older men), Theo for comedy |
| **Hook style** | Talk from frame 0. Confession, contrarian claim or two-sided split. On-screen text = the claim | "Send this to…" framing or relatable couple tension. Test two hooks per video with **Trial Reels** (shown to non-followers first) | First frame + title must promise the payoff. Calmer on-screen text; search words in the title |
| **Length** | 18–25 s | 18–30 s | 20–35 s; loop the ending into the first line |
| **CTA** | Comment trigger first ("Which one are you? 👇"), then "Quiz in bio" | "Send this to him 📩" + "Link in bio". Later: comment keyword → DM link (needs a DM tool) | Links in Shorts descriptions and comments are **not clickable** → "Quiz link on our channel" (channel profile links are clickable) + Related video link to our best Short |
| **Link** | `https://risenotfall.com/quiz/performance-anxiety?s=tt` | `https://risenotfall.com/quiz/performance-anxiety?s=ig` | Channel link: `https://risenotfall.com/quiz/physical-or-mental?s=yt` |
| **Quiz** | Beat the nerves (3 min) | Beat the nerves (3 min) | Physical or mental? (2 min). Matches the older audience, as `BRIEF.md` asks |
| **End-card archetypes** | Spectator · Pressure Cooker · New-Partner Nerves (no "Bad-Night Loop" on TikTok) | All four Beat-the-nerves types | "Overthinker?" (+ "Physical or mental?" quiz name) |
| **Hashtags** | 3–5: #dating #datingadvice #overthinking #relationships + 1 topical | 3–5; keyword-rich first caption line | 2–3 topical; keywords in title and first description line |
| **Rules that bite** | For You feed excludes sexually suggestive content, including "allusions to sexual activity by adults", and unoriginal re-uploads. Accounts that repeat borderline content lose FYF eligibility. Never call the quiz a diagnosis | Recommendations exclude content that may be sexually suggestive. Originality rules | Altered/synthetic disclosure. "Inauthentic content" (Jul 2026): repetitive template videos and AI personas of real people on health topics can't be monetised. We don't rely on monetisation; keep formats varied and never give health information |
| **Metric to watch** | Average watch time / completion, shares | Sends per reach, average watch time | Viewed vs swiped away, average % viewed |

### What this means for scripts

- **TikTok gets the cleanest angles**: dating, texting, overthinking, manosphere parody. Scripts that rely on the "bad night" implication go to Instagram and YouTube first.
- **Instagram gets a share prompt** on screen or in the caption in every video ("Send this to…").
- **YouTube gets a search title** and a CTA that points to the channel page, never "link in bio".

## Hook rules (all platforms)

1. **Stack the first frame**: character already speaking + on-screen claim (≤8 words) + a visual reaction.
2. **Don't give the punchline away** in the text (Nina v2 lesson: show "We don't remember your bad night", let "You do." land spoken).
3. **Types we use**: confession ("I made a PowerPoint to meet her parents"), contrarian claim ("Your 5am routine is panic with a schedule"), two-sided split ("Same date. Two completely different reviews."), share prompt ("Send this to the man who overthinks dates"), quotable verdict ("Stop auditioning. She already picked you.").
4. **Never**: "Guys, let's talk about…", "Did you know…", "3 tips…", or anything clinical.
5. **Comments**: every video ends with a question people can answer in one word (their archetype) or one line (their own story).

## Recurring series

| Code | Series | Cast | Mechanic |
|---|---|---|---|
| S1 | **Theo Overthinks** | Theo | A normal situation turned into a crisis plan |
| S2 | **Ray Says / Ask Ray** | Ray | Deadpan verdicts; later, replies to **real** viewer comments (never invented ones) |
| S3 | **What She Actually Noticed** | Nina | Men's worry vs women's memory |
| S4 | **The Grindset Hour** | Theo hosts, Ray reacts | Podcast-bro rules deflated by a man married 28 years |
| S5 | **Which One Are You?** | All | Archetype roll-call |
| S6 | **Same Date, Two Reviews** | Theo × Nina | His review vs hers, intercut |

## Weekly rhythm

- One video a day on all three platforms, at the same time each day, using each app's own scheduler. Start with US evening and adjust from analytics.
- Instagram: post hook A as a Trial Reel (shown to non-followers first). If it gets few sends after about 48 h, try hook B as a new trial. Share the winner to followers. Don't run A and B at the same time: they are near-duplicates, which Instagram can de-rank.
- Every Monday: log the four numbers per video (completion or average % viewed, shares or sends, comments, profile or channel visits) and quiz starts by channel (`funnel_counts`) in `winners.md`.

## Sources (checked 2026-12-16)

- Pew Research Center, social media fact sheet (2026 survey): https://www.pewresearch.org/internet/fact-sheet/social-media/ · Americans' Social Media Use 2025: https://www.pewresearch.org/internet/2025/11/20/americans-social-media-use-2025/
- TikTok ranking: https://blog.hootsuite.com/tiktok-algorithm/ · https://www.socialpilot.co/blog/tiktok-algorithm · TikTok For You feed eligibility: https://www.tiktok.com/community-guidelines/en/fyf-standards · repeated borderline content: https://www.yahoo.com/tech/tiktok-block-users-feed-repeatedly-155549425.html
- Instagram ranking: https://buffer.com/resources/instagram-algorithms/ · https://sproutsocial.com/insights/instagram-algorithm/ · https://www.socialpilot.co/blog/instagram-reels-algorithm · recommendations and sensitive content: https://help.instagram.com/1055538028699165
- YouTube Shorts: https://vidiq.com/blog/post/youtube-shorts-algorithm/ · https://outlierkit.com/resources/youtube-shorts-algorithm/ · links: https://support.google.com/youtube/answer/13748639 · related video: https://support.google.com/youtube/answer/14075157 · inauthentic content: https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/
- Hook stack: https://vidico.com/news/best-video-hooks/
