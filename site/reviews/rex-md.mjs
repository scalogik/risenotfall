// Rex MD review. Facts checked 2026-12-21 on Rex MD's own pages, terms, FAQ and help centre, Trustpilot, the BBB and published reviews.
export default {
  provider: "rex-md",
  published: "2026-12-21",
  updated: "2026-12-21",
  title: "Rex MD Review: ED Prices, Pros and Cons | Rise Not Fall",
  h1: "Rex MD review",
  description:
    "Rex MD sells generic sildenafil and tadalafil from $2 a dose, plus brand Viagra and Cialis. What it really costs, how the visit works and the catches.",
  lead: "Rex MD is a men’s health telehealth brand owned by LifeMD, Inc. For ED it sells only FDA-approved tablets: generic sildenafil and tadalafil, and brand-name Viagra and Cialis, with low headline prices per dose. Here’s what you get, what it costs and what the fine print says.",
  verdict: {
    text: "Rex MD is a reasonable pick if you want FDA-approved generic sildenafil or tadalafil at a low listed price per dose, with free shipping and follow-ups through a member portal. The catches: plans renew automatically, its terms say prescription medicines can’t be returned or refunded, it doesn’t name its pharmacy, and monthly prices only appear once you order. If you want to see full prices up front, compare Hims or Ro; for cheap generics without a plan, look at Rocket Rx.",
    goodFor: [
      "You want FDA-approved generic sildenafil or tadalafil, not compounded mixes",
      "You want a low listed price per dose with free shipping and a free consultation",
      "You’d like follow-ups and messaging with your care team included",
    ],
    skipIf: [
      "You want to know which pharmacy fills your prescription",
      "You want the option of a refund if you change your mind after ordering",
      "You’d rather not upload a government ID and a face photo",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "Rex MD, “an Internet property of LifeMD, Inc.”, 236 5th Ave, New York, per its terms. Rex MD says it launched in November 2019."],
    ["Online visit", "A free online questionnaire reviewed by a US state-licensed provider. Rex MD says some states and conditions need a phone or video call, and asks for a government ID and a face photo."],
    ["Pharmacy", "Not named; Rex MD refers to “our partnering pharmacy”"],
    ["Where it’s available", "All 50 states, Rex MD’s FAQ says"],
    ["Billing", "Auto-renewing plans; Eat Proteins (May 2026) describes monthly, 3-, 6- and 12-month cycles"],
    ["Shipping", "Free FedEx two-day shipping in discreet packaging. Rex MD says orders ship within two days; its FAQ says most arrive within 3–5 business days."],
    ["Refunds", "Case by case, Rex MD’s help centre says; its terms say prescription medicines can’t be returned or refunded"],
    ["Insurance", "Not accepted"],
    ["Contact", "(866) 294-3772, Mon–Fri 9:30am–6:30pm ET, or support@rexmd.com. A help-centre article gives (800) 843-9977."],
  ],
  alternatives: ["hims", "ro", "rocket-rx"],
  sections: (p, h) => {
    const hSil = h.provider("hims").products.find((x) => x.id === "hims-sil");
    const roViagra = h.provider("ro").products.find((x) => x.id === "ro-viagra");
    const rocket = h.provider("rocket-rx");
    return `
<h2>What Rex MD is</h2>
<p>Rex MD is a US telehealth service for men. Its terms describe the site as “an Internet property of LifeMD, Inc.”, based at 236 5th Ave in New York, and its FAQ names LifeMD as the parent company. Rex MD says it launched in November 2019 and has been chosen by over 475,000 patients.</p>
<p>Besides ED, it treats premature ejaculation, hair loss, sleep problems, herpes and low testosterone, and runs a weight-loss program. Its terms say medical care comes through LifeMD’s affiliated medical group, led by LifeMD Southern Patient Medical Care, P.C., with prescriptions written by licensed third-party physicians.</p>
<p>For ED, Rex MD sells five products, all FDA-approved tablets. Unlike many rivals, it lists no compounded mints or under-the-tongue mixes.</p>
<ul class="product-list">
${h.products}
</ul>

<h2>The ED medicines</h2>
<ul>
<li><strong>Generic sildenafil</strong> is the active ingredient in Viagra. Rex MD lists it in 20, 50 and 100 mg. Its page says it takes effect in “about 30 minutes” and lasts “about four hours”.</li>
<li><strong>Generic tadalafil</strong> is the active ingredient in Cialis, taken as needed, in 10 or 20 mg.</li>
<li><strong>Daily generic tadalafil</strong> is a low dose (2.5 or 5 mg) taken every day, so you don’t have to plan around sex. Rex MD says its effects can last 24 to 36 hours and that it takes four to five days to become fully effective.</li>
<li><strong>Brand-name Viagra</strong> (50 or 100 mg) and <strong>brand-name Cialis</strong> (10 or 20 mg) are the original brands, at a much higher price.</li>
</ul>
<p>Rex MD calls its generics FDA-approved, which generic sildenafil and tadalafil are. It doesn’t name the manufacturers. A clinician decides which medicine and dose suit you. None of these can be taken with nitrates or “poppers”, as Rex MD’s own pages say, and an erection lasting more than four hours needs emergency care.</p>
<p>Rex MD also offers sertraline for premature ejaculation, which its FAQ prices from $27 a month. Sertraline is FDA-approved for depression and anxiety; using it for early ejaculation is off-label.</p>

<h2>How much does Rex MD cost?</h2>
<p>Rex MD prices ED medicines per dose. On December 21, 2026, its medications page listed:</p>
<ul>
<li>Generic sildenafil: $2 (20 mg) or $6 (50 or 100 mg) a dose</li>
<li>Generic tadalafil: $6 a dose (10 or 20 mg)</li>
<li>Daily generic tadalafil: $2 a dose (2.5 or 5 mg)</li>
<li>Brand-name Cialis: $29 a dose; brand-name Viagra: $96 a dose</li>
</ul>
<p>The consultation and shipping are free, and Rex MD doesn’t take insurance. Its banners advertise “Save up to 95%” and “$2 per tablet”, but $2 applies to the 20 mg sildenafil tablet and daily tadalafil; the sildenafil page itself says “as little as $6 a pill” for the usual strengths.</p>
<p>Rex MD’s product pages don’t show how many doses you get or what a month costs. Eat Proteins (May 8, 2026) and a Hims blog post (August 2025) say monthly plans start at <strong>$36 for six doses</strong> of generic sildenafil or <strong>$54</strong> for daily tadalafil. Eat Proteins adds that 3-, 6- and 12-month cycles cost less per month, saving “up to 40%” on a year’s supply.</p>
<p>Sources disagree on the details. HelpGuide’s review, which carries no date, lists higher prices per tablet that depend on plan length: from $6 (12-month plan) to $10 (monthly) for as-needed sildenafil or tadalafil, and $1.80 to $3 for daily tadalafil. And Rex MD’s own comparison with Ro, updated April 2026, says it has “no confusing subscription tiers or bundled packages”, while its terms describe auto-renewing subscriptions. Check the final price at checkout.</p>
<p>How that compares: Hims lists generic sildenafil at ${h.range(hSil.perDose)} a dose, Ro charges ${h.range(roViagra.perDose)} a dose for brand-name Viagra, and Rocket Rx lists generics ${h.range(rocket.perDose).replace("From", "from")} a tablet. Check <a href="/cost/sildenafil">what sildenafil costs</a> and <a href="/cost/tadalafil">what tadalafil costs</a> at pharmacies, or use the <a href="/cost">cost calculator</a>.</p>

<h2>How the online visit works</h2>
<ol>
<li>You fill in a free online questionnaire about your symptoms, health history and goals. Rex MD asks you to upload a government-issued ID and a recent face photo to confirm who you are, and its ED page says you may need a blood pressure reading, which a pharmacy can take.</li>
<li>A Rex MD-affiliated provider reviews your answers. Rex MD’s FAQ says its providers are board-certified, US-based and licensed in the states where they practise, and that many patients won’t need to speak to one. Some states and conditions require a phone or video call.</li>
<li>If a prescription is appropriate, a partner pharmacy ships it free in discreet packaging. Rex MD says it ships within two days.</li>
</ol>
<p>Rex MD says follow-ups are free once you have your treatment, and that you can message your care team and reach your provider through the member portal. HelpGuide reports that the prescription has to be renewed with a yearly consultation.</p>

<h2>Cancellation, refunds and the fine print</h2>
<p>Rex MD’s terms of use, last updated May 22, 2026, say:</p>
<ul>
<li><strong>Auto-renewal.</strong> Recurring fees are charged in advance, and Rex MD won’t ask you to approve each renewal.</li>
<li><strong>Cancelling.</strong> You can cancel by calling (866) 294-3772; customers in California, New York and parts of Vermont on a plan of a year or longer can also cancel in the member portal or by email. The terms add that renewal orders “must be cancelled within (12) hours of the renewal subscription date”, without saying clearly whether before or after. Cancel well ahead of a renewal to be safe.</li>
<li><strong>Refunds.</strong> “All sales are final and non-refundable” unless stated otherwise, and “Prescription Medications are not eligible for return or refund.”</li>
<li><strong>Disputes</strong> go to binding arbitration in New York, with a class-action waiver. You can opt out within 30 days of first using the site.</li>
</ul>
<p>Rex MD’s FAQ is gentler: it says you can pause or cancel “at any time” by phone, email or the patient portal, that refunds are handled case by case, and that you get a full refund if a provider finds you ineligible. Its help centre also says refunds are case by case but that prescriptions can’t be refunded. If you want a refund, ask before your order is filled.</p>

<h2>Is Rex MD legit?</h2>
<p>It passes our checks:</p>
<ul>
<li>A US state-licensed provider reviews each consultation before anything is prescribed, Rex MD says, and it asks for ID to confirm who you are.</li>
<li>Its pages show a LegitScript Certified seal with a link to verify it, and its FAQ says it is LegitScript certified. LegitScript certifies online pharmacies and telehealth services. We couldn’t check LegitScript’s database directly, so use the seal’s link yourself.</li>
<li>Rex MD doesn’t name its pharmacy. LifeMD said in September 2025 that it runs its own affiliated pharmacy, opened in August 2024 and then licensed in 13 states, but it didn’t say whether Rex MD orders go there.</li>
<li>A search of FDA warning letters on December 21, 2026 found none naming Rex MD or LifeMD.</li>
<li>Rex MD’s Trustpilot page showed 4.6 out of 5 from 5,325 reviews on December 21, 2026, with 7% one-star. One-star reviews posted between August and October 2026 describe unexpected charges, refused cancellations, refills charged after cancelling and delivery problems.</li>
<li>The BBB rated Rex MD B- with 48 complaints and no accreditation, on a profile copy dated November 2026. The Hims blog post (August 2025) reported an F rating with 72 complaints.</li>
</ul>
<p>Rex MD is an established service selling only FDA-approved ED medicines at low listed prices. The trade-offs: an unnamed pharmacy, auto-renewing plans with strict refund terms, and monthly prices you only see once you order.</p>`;
  },
  faq: [
    ["Is Rex MD legit?", "It appears so. Rex MD is owned by LifeMD, Inc., a US-licensed provider reviews each consultation, and it shows a LegitScript seal. A search on December 21, 2026 found no FDA warning letter about it. It doesn’t name its pharmacy."],
    ["Are Rex MD’s ED medicines FDA-approved?", "Yes. Its ED products are generic sildenafil and tadalafil, which are FDA-approved generics, and brand-name Viagra and Cialis. It lists no compounded ED products."],
    ["How much does Rex MD cost?", "Rex MD lists generic sildenafil at $2 (20 mg) or $6 (50 or 100 mg) a dose, generic tadalafil at $6, daily tadalafil at $2, brand-name Cialis at $29 and brand-name Viagra at $96. Eat Proteins (May 2026) says monthly plans start at $36 for six doses of sildenafil. Consultation and shipping are free."],
    ["Can I cancel Rex MD and get a refund?", "You can cancel by phone, and Rex MD’s FAQ says also by email or the patient portal. Its terms say prescription medicines can’t be returned or refunded, and its help centre says other refunds are case by case."],
  ],
  sources: [
    { title: "Rex MD: medications and pricing", url: "https://rexmd.com/our-medications/" },
    { title: "Rex MD: erectile dysfunction treatment", url: "https://rexmd.com/our-medications/erectile-dysfunction/" },
    { title: "Rex MD: generic sildenafil", url: "https://rexmd.com/our-medications/erectile-dysfunction/generic-viagra-sildenafil/" },
    { title: "Rex MD: daily generic tadalafil", url: "https://rexmd.com/our-medications/erectile-dysfunction/daily-generic-cialis-tadalafil/" },
    { title: "Rex MD: FAQ", url: "https://rexmd.com/faq.php" },
    { title: "Rex MD: terms of use (last updated May 22, 2026)", url: "https://rexmd.com/terms.php" },
    { title: "Rex MD: about", url: "https://rexmd.com/about/" },
    { title: "Rex MD: Rex MD vs Ro (updated April 29, 2026)", url: "https://rexmd.com/learn/rexmd-vs-ro-ed-treatment" },
    { title: "Rex MD help centre: can I get a refund?", url: "https://support.rexmd.com/hc/en-us/articles/360045049654-Can-I-get-a-refund" },
    { title: "Rex MD help centre: how do I cancel my subscription?", url: "https://support.rexmd.com/hc/en-us/articles/23342152322967-How-do-I-cancel-my-subscription-and-will-I-receive-a-refund" },
    { title: "Eat Proteins: Rex MD review (May 8, 2026)", url: "https://eatproteins.com/rex-md-review/" },
    { title: "HelpGuide: Rex MD ED review", url: "https://helpguide.org/handbook/erectile-dysfunction/rex-md-ed-review" },
    { title: "Hims blog: Rex MD reviews (a rival’s post, August 2025)", url: "https://hims.com/blog/rex-md-reviews" },
    { title: "LifeMD: pharmacy expands into non-sterile compounding (September 18, 2025)", url: "https://www.nasdaq.com/press-release/lifemd-expands-pharmacy-services-non-sterile-compounding-deliver-personalized-cost" },
    { title: "Trustpilot: Rex MD reviews", url: "https://www.trustpilot.com/review/rexmd.com" },
    { title: "BBB: Rex MD", url: "https://www.bbb.org/us/ny/new-york/profile/telemedicine/rex-md-0121-87148687" },
  ],
};
