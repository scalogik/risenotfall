// Ro (Roman) review. Facts checked 2026-12-18 on Ro's own pages and terms, LegitScript, Trustpilot and published reviews.
export default {
  provider: "ro",
  published: "2026-12-18",
  updated: "2026-12-18",
  title: "Ro ED Review: Sparks, Prices, Pros and Cons | Rise Not Fall",
  h1: "Ro review: is Ro (Roman) worth it for ED?",
  description:
    "Ro sells generic and brand Viagra and Cialis plus compounded Ro Sparks and Daily Rise gummies. What each costs, how the visit works and the fine print.",
  lead: "Ro, which started out as Roman, is one of the biggest US online clinics for erectile dysfunction. It sells almost every option: generics, brand names and two compounded products of its own. Here’s what each costs, how it works and where the catches are.",
  verdict: {
    text: "Ro is a solid, established choice with its own pharmacy, a free online visit and free follow-ups, and it lets you choose between FDA-approved generics, brand names and compounded products in one place. Generic sildenafil is fairly priced and brand-name Viagra costs less than at Hims. But generic tadalafil and brand-name Cialis cost more than at Hims, and Ro’s headline product, Sparks, is compounded, not FDA-approved and pricier per dose than BlueChew MAX.",
    goodFor: [
      "You want generic sildenafil from a large service that runs its own pharmacy",
      "You want to be able to switch between generic, brand-name and compounded options without changing service",
      "You value free, unlimited follow-ups with a provider",
    ],
    skipIf: [
      "You want daily or higher-dose tadalafil at a low price",
      "You only want FDA-approved medicine and are drawn to Sparks for speed",
      "You want a clear returns policy: prescription products can’t be sent back",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "Roman Health Ventures Inc., trading as Ro (formerly Roman), founded in 2017 in New York"],
    ["Online visit", "An online questionnaire reviewed by a US-licensed physician or nurse practitioner. Ro says you hear back within about 24 hours; some states require a phone or video call."],
    ["Pharmacy", "Roman Health Pharmacy LLC, Ro’s own mail-order pharmacy, NABP-accredited as a Digital Pharmacy, or partner pharmacies in the “Ro Pharmacy Network”"],
    ["Where it’s available", "US only; Ro’s terms say some services are limited to certain states"],
    ["Billing", "Recurring plans (monthly or quarterly). Ro’s terms say some services charge when you submit a request, others only after onboarding."],
    ["Refunds", "Automatic refund if a provider decides treatment isn’t suitable. Prescription products can’t be returned unless they arrive damaged, Innerbody reports."],
    ["Shipping", "Free and discreet, Ro says; its Sparks page says about 4 to 7 days"],
  ],
  alternatives: ["hims", "bluechew", "rugiet"],
  sections: (p, h) => {
    const hSil = h.provider("hims").products.find((x) => x.id === "hims-sil");
    const max = h.provider("bluechew").products.find((x) => x.id === "bc-max");
    const ready = h.provider("rugiet").products.find((x) => x.id === "rugiet-ready");
    return `
<h2>What Ro is</h2>
<p>Ro is a US telehealth company run by Roman Health Ventures Inc. It launched in New York in October 2017 as <strong>Roman</strong>, an online clinic and pharmacy for erectile dysfunction, and renamed itself Ro in 2018 as it added other conditions such as hair loss. Many of its ED pages still carry the Roman name. It now also runs a large weight-loss program, but ED is where it started, and it still sells more ED options than most rivals.</p>
<p>Ro’s terms name the companies behind the service: Roman Health Ventures Inc., Roman Health Medical LLC, Roman Health Pharmacy LLC and affiliated physician practices. Prescriptions come from those practices’ US-licensed doctors and nurse practitioners, not from Ro itself.</p>
<p>For ED, Ro sells six products:</p>
<ul class="product-list">
${h.products}
</ul>

<h2>Ro Sparks: what’s in it</h2>
<p>Sparks is Ro’s own product and the one it advertises most. It combines <strong>sildenafil</strong> (the active ingredient in Viagra) and <strong>tadalafil</strong> (the active ingredient in Cialis) in one dose that dissolves under the tongue.</p>
<ul>
<li><strong>It’s compounded.</strong> Ro’s Sparks page says it in plain words: “Compounded medication. Not FDA-approved.” Its pricing page adds that compounded products don’t go through FDA review of safety, effectiveness or manufacturing. Sildenafil and tadalafil are each well studied; this combination, taken under the tongue, hasn’t been through FDA review.</li>
<li><strong>The dose.</strong> Ro’s pricing page and its comparison with Hims list 55 mg sildenafil and 22 mg tadalafil per dose, and Innerbody reports the same. The Sparks product page itself doesn’t give the amounts.</li>
<li><strong>The format.</strong> Sources describe it differently. Ro’s comparison page and Innerbody call it a dissolvable tablet held under the tongue, while Ro’s Sparks pages describe a single-serve dose that dissolves under the tongue. Either way, you don’t swallow it with water.</li>
<li><strong>The speed claim.</strong> Ro says Sparks works in about 15 minutes on average, counted from when it has dissolved, and that the tadalafil lasts up to 36 hours. That’s Ro’s claim; Innerbody points out the combination hasn’t been tested this way.</li>
<li><strong>The limits.</strong> Ro says not to take Sparks more than once in 24 hours, or within 24 hours of any other ED medicine.</li>
</ul>
<p>Sparks isn’t unique. BlueChew MAX (${h.range(max.perDose)} a dose) also combines the two medicines under the tongue, and Rugiet Ready (${h.range(ready.perDose)} a dose) adds a third. Both are compounded too.</p>

<h2>Daily Rise gummies</h2>
<p>Daily Rise is a chewable gummy with 7 mg of tadalafil, taken once a day so there’s always some in your system. It’s also compounded and not FDA-approved: Ro lists it among its compounded options. FDA-approved tadalafil comes as a tablet you swallow; 7 mg in a gummy is Ro’s own formula.</p>

<h2>Generic and brand-name tablets</h2>
<p>Ro also sells the FDA-approved versions: generic sildenafil in 25, 50 and 100 mg, generic tadalafil, and brand-name Viagra and Cialis. These are the options with the most evidence behind them, and a clinician decides which one and which dose fits you. Ro’s main sildenafil page doesn’t give a generic price; it says the generic is up to 95% cheaper than brand-name Viagra.</p>
<p>As with every ED medicine, none of these can be taken with nitrates, and they can interact with some blood pressure medicines. Ro’s FAQ explains why it needs your blood pressure before prescribing.</p>

<h2>How much does Ro cost?</h2>
<p>Ro’s pricing page, read on December 18, 2026, lists:</p>
<ul>
<li><strong>Generic sildenafil:</strong> $4 (25 mg), $6 (50 mg) or $10 (100 mg) a dose. Vial, which checked the prices in October 2026, reports the same and notes dosing minimums apply.</li>
<li><strong>Generic tadalafil:</strong> $11 (5 mg) or $44 (10 or 20 mg). The page doesn’t say per what; Vial reads these as per dose. An older Ro comparison page (August 2025) said daily generic tadalafil started at $32 for the first month, so check the price at checkout.</li>
<li><strong>Ro Sparks:</strong> $48 a month for 4 doses, $72 for 6, $96 for 8 or $120 for 10, which is $12 a dose. Quarterly plans take $15 off every 3 months; Innerbody puts that at $43–$115 a month, or about $10.75 a dose.</li>
<li><strong>Daily Rise gummies:</strong> $89 a month on a 1-month plan or $69 a month on a 3-month plan, which works out to about $2.30–$2.97 a day.</li>
<li><strong>Brand-name Viagra:</strong> $90 a dose at any strength. <strong>Brand-name Cialis:</strong> $20 (5 mg) or $80 (10 or 20 mg) a dose.</li>
</ul>
<p>Ro says the online visit is free in most cases and that shipping and follow-ups are free. Its $15-off offers apply to new patients on a recurring plan, and the plan then renews at the regular price until you cancel.</p>
<p>Generic sildenafil at $4–$10 a dose is in line with Hims (${h.range(hSil.perDose)} a dose). Generic tadalafil is where Ro looks expensive: Hims lists daily tadalafil from $40 a month and as-needed tadalafil at $8–$9.50 a dose. Brand names are mixed: Ro’s $90 Viagra is below the $136 a dose Hims lists, but its $80 Cialis is well above Hims’s $32. Compare with <a href="/cost/tadalafil">what tadalafil costs</a>, or use the <a href="/cost">cost calculator</a> to check against how often you’d use it.</p>

<h2>How the online visit works</h2>
<ol>
<li>You fill in an online visit about your symptoms and medical history, including a blood pressure reading.</li>
<li>A US-licensed physician or nurse practitioner reviews it. Ro says you hear back within about 24 hours. Some states require a phone or video call; otherwise, there isn’t one.</li>
<li>If treatment is suitable, the prescription goes to Ro’s pharmacy network, or, for some medicines, to a pharmacy you choose.</li>
<li>Your order ships free in plain packaging. Ro’s Sparks page says delivery takes about 4 to 7 days.</li>
</ol>
<p>After that, refills ship monthly or quarterly, and you can message your provider at no extra cost. Ro says follow-ups are unlimited.</p>

<h2>Cancellation, refunds and the fine print</h2>
<p>Ro’s terms of use (last revised October 2, 2026) say:</p>
<ul>
<li>You can cancel a subscription at any time before the cancellation cutoff shown when you buy it. Ro’s “How it works” page says there’s no sign-up or cancellation fee.</li>
<li>If a provider decides treatment isn’t right for you, any charge is refunded automatically, which can take 5 business days or more.</li>
<li>Otherwise, fees generally aren’t refundable. Innerbody reports there are no returns on prescription products unless they arrive damaged or unusable, and Vial says Ro treats all sales of prescription products as final.</li>
</ul>
<p>When you’re charged isn’t entirely clear. Ro’s terms say some services charge when you submit a request and others only after onboarding. Innerbody says you’re billed as soon as a prescription is approved, which has surprised some customers.</p>

<h2>Is Ro legit?</h2>
<p>Yes, by every check we use:</p>
<ul>
<li>A US-licensed clinician reviews every visit before prescribing.</li>
<li>Ro runs its own mail-order pharmacy, Roman Health Pharmacy, which says it’s accredited by the National Association of Boards of Pharmacy (NABP) as a Digital Pharmacy. It lists licensed locations in Torrance, California; Boynton Beach, Florida; and Romeoville, Illinois, and says some other locations closed in 2023 and 2025.</li>
<li>LegitScript, which certifies online pharmacies and telehealth services, publishes a case study on Roman’s certification, and Ro’s pharmacy page shows the LegitScript seal. Vial’s comparison doesn’t mention it, so check the seal’s current status yourself.</li>
<li>Vial found no FDA, OIG or DEA actions against Ro in public records, and our own search today found no FDA warning letter about Ro’s ED products.</li>
<li>Ro’s Trustpilot page showed 3.9 out of 5 from 8,435 reviews on December 18, 2026. Innerbody reported a lower 3.7 out of 5 on Trustpilot from about 3,000 reviews, without a date. Innerbody also reports a BBB rating of A+.</li>
</ul>
<p>Ro is bigger and more transparent than most newer services: it publishes a price for every product and names its pharmacy. The trade-offs are higher prices for tadalafil and Sparks, and a headline product that is compounded.</p>`;
  },
  faq: [
    ["Is Ro Sparks FDA-approved?", "No. Ro Sparks is a compounded medication. Ro’s own pages say it is not FDA-approved and doesn’t go through FDA review of safety, effectiveness or manufacturing. Ro’s generic sildenafil and tadalafil and its brand-name Viagra and Cialis are FDA-approved."],
    ["How much does Ro cost for ED?", "Generic sildenafil is $4–$10 a dose. Ro Sparks is $48–$120 a month for 4–10 doses, less on a quarterly plan. Daily Rise gummies are $69–$89 a month. Generic tadalafil is listed at $11 or $44, and brand-name Viagra at $90 a dose."],
    ["What’s in Ro Sparks?", "Sildenafil and tadalafil, the active ingredients in Viagra and Cialis. Ro’s pricing page lists 55 mg sildenafil and 22 mg tadalafil, in a dose that dissolves under the tongue."],
    ["Are Ro and Roman the same company?", "Yes. Roman launched in 2017 and renamed itself Ro in 2018. Roman Health Ventures Inc. runs Ro, and Ro’s ED pages and its pharmacy still use the Roman name."],
    ["Is Ro legit?", "Yes. A US-licensed physician or nurse practitioner reviews every visit, Ro runs its own pharmacy, which says it is NABP-accredited, and it shows a LegitScript certification seal. No FDA warning letter about its ED products turned up in our search."],
    ["Can I return my Ro order?", "Generally no. Prescription products can’t be returned unless they arrive damaged or unusable, Innerbody reports. If a provider decides treatment isn’t suitable, Ro refunds any charge automatically."],
  ],
  sources: [
    { title: "Ro: ED treatment prices", url: "https://ro.co/lp/ed-pricing" },
    { title: "Ro: Ro Sparks", url: "https://ro.co/sparks/" },
    { title: "Ro: Ro vs Hims (Ro’s own comparison, updated August 2025)", url: "https://ro.co/erectile-dysfunction/ro-vs-hims/" },
    { title: "Ro: how it works", url: "https://ro.co/roman/how-it-works/" },
    { title: "Ro: terms of use (revised October 2, 2026)", url: "https://ro.co/terms-of-use/" },
    { title: "Ro: Roman Health Pharmacy", url: "https://ro.co/rhp/" },
    { title: "LegitScript: Roman Health certification case study", url: "https://www.legitscript.com/customers/roman-health/" },
    { title: "Innerbody: Ro Sparks review (updated August 2026)", url: "https://www.innerbody.com/ro-sparks-review" },
    { title: "Vial: Hims & Hers vs Ro (prices checked October 2026)", url: "https://www.getvial.com/compare/hims-hers-vs-ro" },
    { title: "Trustpilot: Ro reviews", url: "https://www.trustpilot.com/review/ro.co" },
    { title: "Wikipedia: Ro (company)", url: "https://en.wikipedia.org/wiki/Ro_(company)" },
    { title: "FDA: compounding and the FDA, questions and answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
  ],
};
