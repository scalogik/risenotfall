# Research: US ED telehealth market, audience and channels

Compiled 2026-12-14 for Rise Not Fall. Read with `BRIEF.md`. Prices and program terms change often: **re-check before publishing any number**, and show a "last checked" date next to prices on the site.

---

## 1. Key takeaways

1. **Most partner products are compounded, not FDA-approved.** BlueChew chewables, Rugiet Ready, BraveRx Surge, Hims Hard Mints and the "Quad" products are compounded. The FDA has sent warning letters over how compounded ED drugs are marketed, including to BlueChew in September 2025 over claims like "Same active as Viagra". **Our copy must never call compounded products "generic Viagra/Cialis", "FDA-approved" or "the same as" a branded drug.**
2. **Price is the big differentiator and it's confusing.** Standard generics run roughly $2–$10 a dose. Compounded multi-ingredient products run roughly $6–$20+ a dose. Few sites explain this honestly, which gives us a clear editorial angle.
3. **Two product camps map onto our two audiences.**
   - **Simple, cheap, as-needed** (generic sildenafil or tadalafil, BlueChew chewables) suits first-timers and "is it mental?" men.
   - **Multi-ingredient "performance" blends** (Rugiet Ready, BraveRx Surge, Quad, Hims 3-in-1) suit men chasing speed, strength or arousal. Note: their extra ingredients, such as apomorphine, have far less evidence than sildenafil or tadalafil.
4. **Young men are a real ED audience, not just "performance" buyers.** One clinic study found about 1 in 4 men with new ED were 40 or younger. Young men talk about porn, anxiety and "is it in my head?". Fewer than a third of Reddit posters had seen a doctor.
5. **Paid social for prescription drugs is mostly closed to affiliates.** Meta only allows LegitScript-certified telehealth or pharmacies to promote prescription drugs. Ads promoting our quizzes or education (not the drugs) must target 18+ and avoid sexual framing. **Organic content is the main engine; plan for that.**
6. **Mainstream email tools ban this category** (Mailchimp, Resend, Kit and beehiiv all prohibit promoting prescription medicines). **Plan: educational newsletters that link to our own pages, a subscriber list we own in D1, and sending through a raw service such as Amazon SES** (see section 4).
7. **Validated self-assessment exists, but it's licensed.** The SHIM/IIEF-5 is the standard 5-question ED screener. Clinical copies note it is "adapted by permission" of the publisher. Either get permission, or write our own clearly non-diagnostic questions.

---

## 2. Partner providers

All require an online medical consultation and ship to the US. Prices are from third-party reviews checked Dec 2026 and vary by dose and plan length. Use them as ranges, not quotes.

| Provider | Main ED products | Format | FDA status | Typical price signals |
|---|---|---|---|---|
| **BlueChew** | Chewable sildenafil, tadalafil, vardenafil; combos (MAX, VMAX, GOLD with oxytocin + apomorphine); DailyTAD | Chewable / sublingual | Compounded | Plans ~$20–$130/mo; combos up to ~$479 (telehealthmatch, Sep 2026). Frequent free-first-month offers. |
| **Rugiet** | **Ready**: sildenafil + tadalafil + apomorphine. Also Go Long (tadalafil + paroxetine, for ED + PE), Daily Boost (tadalafil + DHEA), Grower | Sublingual troche | Compounded | Ready "from $7.29/dose" on a 3-month plan (~$10/dose otherwise). Claims ~15 min onset, up to 36 h. |
| **Hims** | Generic sildenafil and tadalafil (incl. daily), branded Viagra/Cialis, Hard Mints (sildenafil + tadalafil chewable), 3-in-1 | Tablets, chewables | Generics FDA-approved; Hard Mints compounded | Generic sildenafil from ~$16–22/mo; generic tadalafil from ~$24/mo; Hard Mints from ~$30–40/mo (~$8/dose seen at checkout Sep 2026). |
| **BraveRx** | Surge Max (tadalafil 15 + sildenafil 40 + apomorphine 3 mg), Surge Daily Core/Pro, Prime Max Core/Pro (tadalafil + vardenafil ± apomorphine, L-citrulline) | Oral dissolving tablet, capsules | Compounded | Own site: "from $79/mo" (Surge Max) to $139/mo; reviews cite ~$119–$229 per 6–18 tablets (~$13–20/dose). |

**Our honest positioning per provider (draft):**
- **BlueChew:** easiest, cheapest first step, chewable, as-needed. Best for first-timers and situational or anxiety ED.
- **Hims:** widest range, including FDA-approved generics and daily tadalafil, plus ongoing provider messaging. Best for "I want the standard, proven option" and daily users.
- **Rugiet:** fastest-acting premium blend, plus a PE combo (Go Long). Best for the performance and timing audience willing to pay more.
- **BraveRx:** multi-ingredient blends, daily options. Best for men who say standard pills didn't work well enough. Premium price.

### "Quad": needs owner confirmation
Two different compounded "QUAD" products appear:
- **FeelGood QUAD**: sildenafil + tadalafil + L-citrulline + apomorphine, sublingual liquid, about $114/mo advertised.
- **MEDVi Quad**: sildenafil + tadalafil + PT-141 + L-citrulline (reformulated 2026).

Which one, if either, is the partner?

---

## 3. Other US ED telehealth brands with affiliate programs

These were seen listed on affiliate networks. Status and payouts change, so confirm in each network before relying on them.

| Brand | Notes | Networks seen |
|---|---|---|
| **Ro** | Generic sildenafil/tadalafil (Pfizer-sourced generic sildenafil), Ro Sparks (compounded), Daily Rise | FlexOffers |
| **Rex MD** (LifeMD) | Generics from ~$2/dose, ED + PE + hair | BlueAff / CPG Affiliate Partners |
| **MEDVi** | Quad (compounded) | BlueAff, Everyday Dose, Katalys |
| **Mango Rx** | Sildenafil/tadalafil, ~$59–159/mo | Impact, Sale Gains |
| **Lemonaid** | Generics; has paid per quiz completion and per purchase historically | Impact |
| **RocketRx** | FDA-approved ED treatments | Awin (30-day cookie) |
| **FeelGood** | QUAD | Unknown |

### Affiliate program notes (verify in each dashboard)
- **Hims:** Impact (US), and historically ShareASale/CrakRevenue; mixed reports of per-sale % or flat per-lead payouts.
- **BlueChew:** FlexOffers listing showed **paused**, and Awin **closed**. The owner should confirm the active program.
- **Rugiet and BraveRx:** listed on FlexOffers/Cuelinks (sub-networks often pay per click). One BraveRx listing required **organic promotion only, no social media ads**. **Check every program's traffic rules (social, paid ads, email, brand bidding) before launching channels.**
- Programs commonly forbid brand bidding and unapproved creatives, and require FTC disclosure on every placement.

---

## 4. Regulation and platform rules that shape what we build

### FDA: compounded-drug marketing
- FDA warning letters (Sep 2025 batch; later waves in Mar, Jun and Nov 2026) target telehealth marketing of compounded drugs. Examples cited for BlueChew include "SIL: Same active as Viagra" and "TAD: Same active as Cialis".
- **Our rules:**
  - Call compounded products "compounded" and say they are not FDA-approved.
  - Never say "generic Viagra" or "FDA-approved" about them.
  - Never say "same as" a branded drug, "clinically proven" or "FDA-registered".
  - No efficacy claims beyond what the evidence supports.

### Meta (Facebook, Instagram)
- **Ads:** promoting prescription drugs needs LegitScript certification plus Meta's written permission, is US/Canada/New Zealand only, and must target 18+. Telehealth providers need LegitScript; **an affiliate site can't run ads that promote prescription drugs.**
- Health ads about ED or PE (non-Rx) must target 18+.
- **Implication:** any paid ads should promote the quiz or education ("Is it physical or mental? Take the 2-minute check"), not the medicines. Treat this as unconfirmed and get advice before spending.

### TikTok
- **Ads:** healthcare ads must comply with local law, must not focus on sexual pleasure, and must be restricted to 18+. Sexual products are not allowed.
- **Organic:** health misinformation can make content ineligible for the For You feed. Keep claims accurate and non-sexual.

### FTC
- Clear affiliate disclosure on site pages, in quiz results, in emails and on social posts linking to offers.

### Privacy (from earlier analysis)
- Ad pixels on ED pages risk FTC action (GoodRx, BetterHelp precedents) and state health-data laws (e.g., Washington). If pixels are used: load them only after consent, never send them quiz answers, and only fire neutral events.

### Email providers (checked 2026-12-14)
Every mainstream newsletter tool checked bans promoting prescription medicines:
- **Mailchimp:** prohibits "pharmaceutical products"; affiliate marketing is a restricted industry.
- **Resend:** prohibits "pharmaceutical products, including supplements".
- **Kit (ConvertKit):** prohibits "online pharmacies or the sale of prescription medicine" and "CPA affiliate type sites".
- **beehiiv:** prohibits "the promotion or sale of prescription medications" and content "created primarily for affiliate marketing".

**Recommended approach:**
1. **Newsletter content stays educational** (confidence, anxiety, lifestyle, how treatment works) and links to **our own pages**, never directly to affiliate offers or product sales pages. The affiliate step happens on the site, with disclosure.
2. **Own the list:** store subscribers in our D1 database (double opt-in, consent recorded, one-click unsubscribe) and send through a raw sending service such as **Amazon SES**. AWS's policy targets spam, abuse and illegal content rather than naming this category, and SES monitors complaint and bounce rates. This keeps us portable if any provider objects.
3. Re-check the chosen provider's policy before launch, and describe the use case honestly when applying (e.g., for SES production access).

---

## 5. Audience insights

### Facts we can use (with sources)
- US prevalence: an estimated **30–50 million** men have ED; about **40% are affected at age 40 and 70% by age 70** (NIDDK).
- ED **is not a routine part of aging** and can signal other conditions (diabetes, heart and blood-vessel disease, hormones), plus medicines, mental and emotional issues, and lifestyle (inactivity, alcohol, smoking) (NIDDK).
- **Young men:** in one Milan clinic, **26% of men seeking help for new ED were ≤40**, and nearly half of those had severe ED (Capogrosso et al., J Sex Med 2013). This was a single clinic, so cite it carefully.
- **On Reddit:** young men often self-report psychogenic ED and depression. Only **28% had seen a health professional**, and 20% tried porn or masturbation abstinence (Urology 2020).
- **Tone:** across ~8,000 Reddit posts, **anxiety** appeared more than shame or embarrassment. Ages **18–29 had the most negative sentiment**. "Porn" and "PIED" were frequent (MedExpress analysis).
- Clinicians generally see younger men skew psychological (performance anxiety, depression, relationship) and older men skew physical.

### Segments, channels and what they ask

| Segment | Likely channels | Their questions (seed list) | Best quiz |
|---|---|---|---|
| **Young, anxious, "is it me?"** (18–34) | TikTok, Reddit, Instagram | Is ED normal at 25? Is it in my head? Does porn cause ED? Why does it work alone but not with a partner? Will it come back? | Physical or mental? |
| **Young performance seekers** (18–34) | TikTok, Instagram, YouTube | How do I last longer? Do ED pills work if you don't have ED? Viagra vs Cialis? How fast does it work? Can I drink on it? | Performance profile |
| **Anxious daters / new partner** (25–45) | Reddit, Instagram, Quora | How to stop performance anxiety? What to say to a partner? Condoms make me lose it, why? | Beat the nerves |
| **Men 40+ with ongoing ED** | Facebook, YouTube, Quora | Is it age or something serious? Will pills work with blood pressure or diabetes meds? Which is cheapest? Daily vs as-needed? | Which service fits me? + physical/mental |
| **Price and comparison shoppers** (all ages) | Google, Reddit, YouTube | BlueChew vs Hims? Is BlueChew legit? Cheapest ED meds online? Compounded vs generic? | Which service fits me? |

---

## 6. Quiz foundations

- **Standard screener:** the IIEF-5/SHIM has 5 questions with scores 5–25 (22–25 no ED, 17–21 mild, 12–16 mild-to-moderate, 8–11 moderate, 5–7 severe). A cutoff of 21 had high sensitivity and specificity in the validation study (Rosen et al. 1999). It is published material reproduced "by permission". **Before using its exact wording commercially, get permission, or use our own non-diagnostic questions** that cover the same themes (confidence, firmness, keeping it, satisfaction).
- **Physical vs mental signals** usable in a quiz (general information, not diagnosis):
  - Erections when alone or in the morning, sudden onset, and situational patterns point toward psychological causes.
  - Gradual onset, problems in every situation and medical risk factors point toward physical causes.
- **Matching logic inputs:**
  - Preferences: as-needed vs daily; budget; format (tablet, chewable, dissolving); speed of onset; wants an FDA-approved generic vs fine with compounded; PE concerns (Rugiet Go Long).
  - Safety screen: nitrates, poppers, recent heart issues. If any apply, show "talk to a doctor" instead of affiliate links.

---

## 7. Competitive landscape

- **Telehealth brands' own quizzes** (Ro, Hims and others) are intake forms that end in a paid consult. They're not neutral, and they push the brand's own products.
- **Affiliate review sites** (many 2026 "best ED treatment" pages) are often templated and inconsistent. They show conflicting prices, "Editor's pick" badges and "reviewed by Dr." bylines that can't be verified. Several push compounded blends as "#1".
- **Gap we can own:**
  1. Interactive, shareable quizzes made for social traffic.
  2. Honest explanations of compounded vs FDA-approved, with real per-dose prices and dates.
  3. Speaking to young men's anxiety without shame.
  4. Clean, fast mobile design.

---

## Sources

- BlueChew prices/products: https://telehealthmatch.com/brand/bluechew · https://medswitcher.com/blog/bluechew-review-2026 · https://healthline.com/health/all-about-bluechew
- FDA warning letter to BlueChew (Sep 9, 2025): https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/dermacare-llc-dba-bluechew-716698-09092025
- FDA telehealth enforcement waves 2026: https://natlawreview.com/article/fdas-focus-returns-compounding-and-telehealth-another-wave-warning-letters · https://www.thefdalawblog.com/2026/12/twenty-eight-letters-one-refrain-fdas-thanksgiving-week-telehealth-sweep-targets-fda-registered-clinically-proven-and-logos-on-the-vial/
- Rugiet: https://ro.co/erectile-dysfunction/rugiet-review/ · https://www.rugiet.com/blog/erectile-dysfunction/5-benefits-sublingual-ed-treatment · https://www.innerbody.com/rugiet-reviews
- BraveRx: https://braverx.com/ · https://www.onlinetherapistai.com/articles/braverx-review · https://circleofgoodhealth.com/braverx-reviews-and-complaints-2026/
- Hims: https://manytreatments.com/brands/hims · https://helmd.com/blog/hims-hard-mints-review/ · https://bestmedshub.com/guides/hims-ed-review-2026/
- Quad: https://www.top10.com/erectile-dysfunction/reviews/feelgood · https://www.webull.com/news/15248109878993920
- Affiliate listings: https://www.flexoffers.com/affiliate-programs/bluechew-affiliate-program/ · https://affi.io/m/bluechew · https://affi.io/m/hims-inc- · https://www.cuelinks.com/campaigns/braverx-affiliate-program · https://www.flexoffers.com/affiliate-programs/rugiet-health-affiliate-program/ · https://affi.io/m/rex-md · https://affi.io/m/medvi · https://affi.io/m/lemonaid-health · https://www.affilitizer.com/programs/mangorx.com · https://www.flexoffers.com/affiliate-programs/ro-affiliate-program/ · https://ui.awin.com/merchant-profile/119043
- Meta drugs and pharmaceuticals ad policy: https://transparency.meta.com/en-us/policies/ad-standards/restricted-goods-services/drugs-pharmaceuticals/ · Health and wellness: https://transparency.meta.com/en-gb/policies/ad-standards/restricted-goods-services/health-wellness
- TikTok ads healthcare policy: https://ads.tiktok.com/help/article/tiktok-ads-policy-healthcare-pharmaceuticals · Community guidelines (integrity): https://www.tiktok.com/community-guidelines/integrity-authenticity/
- Mailchimp AUP: https://mailchimp.com/legal/acceptable_use/ · Resend AUP: https://resend.com/legal/acceptable-use · Kit AUP: https://help.kit.com/en/articles/3038130 · beehiiv AUP: https://www.beehiiv.com/aup · Amazon SES review process: https://docs.aws.amazon.com/ses/latest/DeveloperGuide/faqs-enforcement.html
- Sub-ID formats: Everflow sub1–sub5 https://helpdesk.everflow.io/en/articles/6173403-a-guide-to-parameters-and-macros · Katalys sub_id 1–5 + source https://kb.katalys.com/kb/sourcing-affiliate-links
- NIDDK ED facts and causes: https://niddk.nih.gov/health-information/urologic-diseases/erectile-dysfunction/definition-facts · https://www.niddk.nih.gov/health-information/urologic-diseases/erectile-dysfunction/symptoms-causes
- Young men (Capogrosso 2013): https://www.eurekalert.org/news-releases/757639 · https://medicalxpress.com/news/2013-06-patients-newly-diagnosed-erectile-dysfunction-young.pdf
- Reddit studies: https://pubmed.ncbi.nlm.nih.gov/32437776/ · https://www.urotoday.com/recent-abstracts/men-s-health/erectile-dysfunction/121660-is-it-all-in-my-head-self-reported-psychogenic-erectile-dysfunction-and-depression-are-common-among-young-men-seeking-advice-on-social-media.html · https://nowtoronto.com/lifestyle/erectile-dysfunction-toronto-men-reddit-mens-health/
- IIEF-5/SHIM: https://pubmed.ncbi.nlm.nih.gov/10637462/ · https://mydoctor.kaiserpermanente.org/ncal/Images/Sexual%20Inventory%20for%20Men_tcm75-217040.pdf
