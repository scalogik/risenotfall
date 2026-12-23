// Hone Health review. Facts checked 2026-12-23 on Hone's own ED, sildenafil, tadalafil and home pages, its ED article and help centre, published reviews (Weight Loss Rankings, Top10.com, TelehealthAlly), Hone's sponsored releases, Trustpilot and the BBB. No FDA warning letter to Hone was found on 2026-12-23.
export default {
  provider: "hone-health",
  published: "2026-12-23",
  updated: "2026-12-23",
  title: "Hone Health Review: ED Prices, Pros, Cons | Rise Not Fall",
  h1: "Hone Health review",
  description:
    "Hone Health prescribes generic sildenafil ($40 a month) and tadalafil after a $65 lab test and a video consult. Membership costs, fine print and catches.",
  lead: "Hone Health is a New York telehealth clinic built around blood tests, hormones and longevity. It also prescribes FDA-approved generic sildenafil and tadalafil for ED, but only after a lab test and a consult with a Hone-affiliated physician. Here’s what that costs, how it works and what the fine print says.",
  verdict: {
    text: "Hone makes sense if you already use it for testosterone or longevity care, or you want a blood test and a video consult with a physician before you start ED medicine. For ED alone it’s a slow and opaque route: a $65 lab test comes first, tadalafil needs a monthly membership on top of the medicine, and Hone doesn’t publish doses or tablet counts, so you can’t work out a price per dose. If you just want generic sildenafil or tadalafil, Rex MD, Hims or Ro publish more and are simpler to start.",
    goodFor: [
      "You already see Hone for testosterone or longevity care and want ED medicine on the same account",
      "You want a blood test and a physician video consult before starting treatment",
      "You only want FDA-approved generic tablets, not compounded blends",
    ],
    skipIf: [
      "You want to know your dose, tablet count and price per dose before you pay",
      "You want ED treatment without a lab test or a monthly membership",
      "You want a provider that names its pharmacy and has few billing complaints",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "Time Therapeutics, Inc., trading as Hone Health, New York; care from Broad Health P.A. and other independent Hone-affiliated practices"],
    ["Online visit", "A $65 lab test (at home or at a lab), then a 1:1 video consult with a Hone-affiliated licensed physician, Hone says"],
    ["Pharmacy", "Not named; Hone says partner pharmacies fill prescriptions. Hone’s pages show a LegitScript seal."],
    ["Where it’s available", "Not on Hone’s ED page. An undated help-centre list names 35 states; TelehealthAlly (March 2026) also says about 35."],
    ["Billing", "Membership billed monthly; medication billed separately, 4 business days before it goes to the pharmacy"],
    ["Refunds", "Fees paid aren’t refundable, according to Hone’s own summary of its terms (May 2026)"],
    ["Insurance", "Not accepted; HSA and FSA cards accepted, Hone says"],
    ["Contact", "support@honehealth.com or (833) 444-4483"],
  ],
  alternatives: ["rex-md", "hims", "ro"],
  sections: (p, h) => {
    const himsSil = h.provider("hims").products.find((x) => x.id === "hims-sil");
    const rexSil = h.provider("rex-md").products.find((x) => x.id === "rexmd-sil");
    const strutSil = h.provider("strut-health").products.find((x) => x.id === "strut-sil");
    return `
<h2>What Hone Health is</h2>
<p>Hone Health is a US telehealth clinic at 154 W. 14th Street in New York. Weight Loss Rankings and Hone’s own press material say it is run by Time Therapeutics, Inc., founded by Saad Alam, and that medical care comes from Broad Health P.A., an independent physician-owned group, and other Hone-affiliated practices. Hone’s footer says those practices are independently owned and operated by licensed physicians who use Hone’s platform.</p>
<p>Most of Hone’s business is hormones and longevity. Its home page leads with blood testing, testosterone, weight loss and longevity treatments; sexual function is one category among about eight. For ED, Hone lists two medicines:</p>
<ul class="product-list">
${h.products}
</ul>

<h2>The ED medicines</h2>
<ul>
<li><strong>Generic sildenafil</strong> is the active ingredient in Viagra. Hone’s sildenafil page calls it “the generic for Viagra” and lists it at $40 a month.</li>
<li><strong>Generic tadalafil</strong> is the active ingredient in Cialis. Hone calls it “an FDA-approved generic for Cialis”, marks it members only, and lists it at $25 a month plus a membership. Its page describes as-needed use, at least 30 minutes before sex and not more than once every 24 hours.</li>
</ul>
<p>Neither is compounded, as far as Hone’s pages show: they describe standard generics, not custom blends. Three things Hone leaves unclear:</p>
<ul>
<li><strong>No doses or tablet counts.</strong> Hone’s product pages and help centre say your physician sets the dose. Nothing says how many doses a month the price buys, so you can’t work out a price per dose.</li>
<li><strong>Capsule or tablet?</strong> Hone’s product pages label both medicines “capsule”; its help centre and its own ED article say tablets. Ask before you order if it matters to you.</li>
<li><strong>Daily tadalafil.</strong> Hone’s page only describes as-needed tadalafil and shows no price for a daily dose.</li>
</ul>
<p>Hone also lists PT-141, which it calls a “non-vascular arousal agent” for sex drive, at $130 a month plus a membership. It isn’t one of the standard ED medicines, so we haven’t listed it here.</p>
<p>A clinician decides whether either medicine is right for you. Hone’s tadalafil page says it must not be taken with nitrates, alpha-blockers or riociguat. Never take ED medicine with nitrates or “poppers”, and an erection lasting more than four hours needs emergency care.</p>

<h2>How much does Hone Health cost?</h2>
<p>On December 23, 2026, Hone’s ED and product pages listed:</p>
<ul>
<li><strong>Lab test and first consult:</strong> $65 (shown as reduced from $165), for blood testing and a physician consult. Hone’s home page calls this the way to start.</li>
<li><strong>Basic membership:</strong> $25 a month, with lab testing every 6 months, members-only medicine prices and physician consults you pay for separately.</li>
<li><strong>Premium membership:</strong> $155 a month, with regular lab testing, physician consults and “full access” to Hone’s medicines. Earlier Hone material (May 2026) gave $149.</li>
<li><strong>Sildenafil:</strong> $40 a month.</li>
<li><strong>Tadalafil:</strong> $25 a month, members only, so at least $50 a month with Basic.</li>
</ul>
<p>Sources disagree on whether sildenafil also needs a membership. The order button on Hone’s sildenafil page leads to a non-member subscription, but Hone’s own ED article (updated November 24, 2026) says an active membership is required for ED medicine. On Hone’s listed prices, the first month costs $105 for sildenafil without a membership, or $115 for tadalafil with Basic. Older figures don’t match: Top10.com (April 2025) reported free intake, plans from $30 a month and lab tests at $45 to $60.</p>
<p>Hone doesn’t accept insurance; its ED article says HSA and FSA cards are accepted. Its help centre says medication is charged four business days before the prescription goes to the pharmacy, separately from the membership.</p>
<p>How that compares: Rex MD plans for generic sildenafil start at ${h.range(rexSil.monthly)} a month, Hims lists sildenafil at ${h.range(himsSil.perDose)} a dose, and Strut Health at ${h.range(strutSil.perDose)}, none of them with a lab test first. See <a href="/cost/sildenafil">what sildenafil costs</a> and <a href="/cost/tadalafil">what tadalafil costs</a> at pharmacies, or use the <a href="/cost">cost calculator</a>.</p>

<h2>How the online visit works</h2>
<ol>
<li>You buy the $65 lab test and give a blood sample at home or at a lab. Hone says it has 2,000+ lab locations; its sponsored release names Quest Diagnostics.</li>
<li>You have a private 1:1 video consult with a Hone-affiliated licensed physician, who reviews your results and history and decides whether to prescribe. Hone’s ED article says a hormone assessment and a consult are needed, and that existing members can’t add ED medicine mid-plan: they wait for their next scheduled consult.</li>
<li>A partner pharmacy ships the medicine to your door. Hone’s help centre says members get 2-day FedEx priority shipping.</li>
</ol>
<p>Weight Loss Rankings (December 2026) puts the consult around day 5 and medicine around day 10. That’s slower than services that only use an online form. Sources disagree on the video call: Top10.com (April 2025) said no video visit is required, and a patient review quoted by TelehealthAlly said everything was handled by message.</p>
<p>After that, Hone says you retest every 3 to 6 months and your protocol is adjusted; Premium includes physician consults, Basic members pay for them.</p>

<h2>Cancellation, refunds and the fine print</h2>
<ul>
<li><strong>Two subscriptions.</strong> Hone’s help centre says membership is billed monthly from your start date and separately from medication subscriptions. Cancelling one doesn’t necessarily cancel the other, so check both.</li>
<li><strong>Cancelling the membership.</strong> The help centre says to use Hone’s membership cancellation form before the next billing period starts; Hone’s sponsored release (May 2026) says you can also cancel by phone or email.</li>
<li><strong>Refunds.</strong> That release, summarizing Hone’s terms, says fees already paid aren’t refundable and cancelling only stops future billing. Hone’s pages say “No commitments. Cancel anytime.” but don’t describe refunds.</li>
<li><strong>Price changes.</strong> The same summary says Hone can change prices with notice, and that refills need a provider’s approval.</li>
</ul>

<h2>Is Hone Health legit?</h2>
<p>It passes our listing checks, with some service complaints to know about:</p>
<ul>
<li>A licensed physician decides whether to prescribe after a lab test and a consult, Hone says. That’s more checking than most ED services do.</li>
<li>Hone’s pages say “Hone Health is LegitScript Certified” and show the seal; Weight Loss Rankings says the seal links to a LegitScript record for Hone’s website. LegitScript certifies online pharmacies and telehealth services. We couldn’t check LegitScript’s database directly, so use the seal’s link yourself.</li>
<li>Hone doesn’t name the pharmacy that fills your prescription.</li>
<li>We found no FDA warning letter to Hone Health on December 23, 2026, and Weight Loss Rankings reports none on file.</li>
<li>Trustpilot showed 4.8 out of 5 from 12,479 reviews on a copy of the page from November 1, 2026; Hone’s home page says 4.8 from 12k. Most reviews are about hormone care, not ED. Low ratings mention billing, a $155 membership on top of medicine costs, and refill delays.</li>
<li>Hone’s BBB page listed 69 complaints in the last three years, 44 closed in the last 12 months, mostly about cancelling, unanswered messages, refunds and prescription delays. BBB customer reviews averaged 3.97 out of 5 from 275. Hone’s own release (April 2026) says it has been BBB-accredited with an A+ since December 2023.</li>
</ul>
<p>Hone is a real, sizeable clinic with more medical checking than most ED services. For ED on its own, though, it publishes less about doses and prices than the alternatives below.</p>`;
  },
  faq: [
    ["Is Hone Health legit?", "It appears so. Hone is run by Time Therapeutics, Inc. in New York, a licensed physician reviews a lab test and consults with you before prescribing, and its pages show a LegitScript seal. We found no FDA warning letter on December 23, 2026. Its BBB page lists complaints about cancelling and slow replies."],
    ["Does Hone Health sell ED medication?", "Yes. Hone prescribes generic sildenafil and generic tadalafil, the active ingredients in Viagra and Cialis. Hone calls its tadalafil FDA-approved. It doesn’t sell compounded ED blends."],
    ["How much does Hone Health cost for ED?", "On December 23, 2026, Hone listed a $65 lab test and first consult, sildenafil at $40 a month, and tadalafil at $25 a month for members, plus a membership of $25 (Basic) or $155 (Premium) a month. It doesn’t say how many doses a month you get."],
    ["Do I need a Hone membership for ED medicine?", "For tadalafil, yes: Hone marks it members only. For sildenafil, sources disagree: the order button leads to a non-member subscription, but Hone’s ED article says an active membership is required. Ask Hone before you pay."],
    ["Can I cancel Hone Health?", "Yes. Hone’s help centre says to cancel your membership with its cancellation form before the next billing period; medication subscriptions are billed separately. Hone’s own summary of its terms says fees already paid aren’t refundable."],
    ["Does Hone Health take insurance?", "No. Hone says its services aren’t covered by insurance, but it accepts HSA and FSA cards."],
  ],
  sources: [
    { title: "Hone Health: erectile dysfunction treatment", url: "https://honehealth.com/mens/erectile-dysfunction-treatment/" },
    { title: "Hone Health: sildenafil", url: "https://honehealth.com/mens/sildenafil/" },
    { title: "Hone Health: tadalafil", url: "https://honehealth.com/mens/tadalafil/" },
    { title: "Hone Health: home page", url: "https://honehealth.com/" },
    { title: "Hone Health: ED medications online (updated November 24, 2026)", url: "https://honehealth.com/edge/erectile-dysfunction-medications-online/" },
    { title: "Hone Health help centre: where are Hone Health services available?", url: "https://z3n-sq-honehealth.zendesk.com/hc/en-us/articles/23179237616531-Where-are-Hone-Health-services-available" },
    { title: "Hone Health help centre: cancellation policy", url: "https://z3n-sq-honehealth.zendesk.com/hc/en-us/articles/23179280454547-Cancellation-Policy" },
    { title: "Hone Health help centre: when am I charged for the medication?", url: "https://z3n-sq-honehealth.zendesk.com/hc/en-us/articles/23179289452179-When-am-I-charged-for-the-medication" },
    { title: "Hone Health help centre: what is included in my monthly membership?", url: "https://z3n-sq-honehealth.zendesk.com/hc/en-us/articles/23179279194387-What-is-included-in-my-monthly-membership" },
    { title: "Weight Loss Rankings: Hone Health review (December 2026)", url: "https://www.weightlossrankings.org/reviews/hone-health" },
    { title: "Top10.com: Hone Health review (April 2025)", url: "https://top10.com/erectile-dysfunction/reviews/hone-health" },
    { title: "TelehealthAlly: Hone Health review (March 2026)", url: "https://www.telehealthally.com/reviews/hone-health" },
    { title: "Newswire: Hone Health review 2026, sponsored release from Hone (May 2026)", url: "https://www.newswire.com/news/hone-health-review-2026-pricing-subscription-fine-print-and-what-to-confirm" },
    { title: "Newswire: Hone Health 2026, sponsored release from Hone (April 2026)", url: "https://www.newswire.com/news/hone-health-2026-what-10-000-users-the-bbb-and-the-fine-print-actually-reveal" },
    { title: "Trustpilot: Hone Health reviews", url: "https://www.trustpilot.com/review/honehealth.com" },
    { title: "BBB: Hone complaints", url: "https://www.bbb.org/us/ny/new-york/profile/telemedicine/hone-0121-87142596/complaints" },
  ],
};
