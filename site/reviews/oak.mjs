// Oak (OakMax) review. Facts checked 2026-12-17 on Oak's own pages and terms and in published reviews.
export default {
  provider: "oak",
  published: "2026-12-17",
  updated: "2026-12-17",
  title: "Oak Review: OakMax Price, Pros and Cons | Rise Not Fall",
  h1: "Oak review: is OakMax worth it?",
  description:
    "Oak sells OakMax, a compounded sildenafil + tadalafil tablet that melts in the mouth, from $79 a month. What it costs, how it works and who it suits.",
  lead: "Oak is an online clinic best known for weight loss. Its ED line is built around OakMax, a compounded tablet with two ED medicines in one. Here’s what you get, what it really costs and what the fine print says.",
  verdict: {
    text: "Oak is a reasonable pick if you want sildenafil and tadalafil in one tablet that melts in your mouth, and you’re happy to pay for three months up front. But Oak publishes less than most rivals: no OakMax doses, no tablet counts, and terms that contradict themselves. If you only want FDA-approved generics, a pharmacy or Hims usually costs less.",
    goodFor: [
      "You want sildenafil and tadalafil in one tablet that melts in the mouth",
      "You’re fine paying for three months up front to get the $79 monthly rate",
      "You already use Oak for weight loss and want one account",
    ],
    skipIf: [
      "You want to know your exact dose and tablet count before you pay",
      "You only want FDA-approved medicine at the lowest price",
      "You might want to cancel, or get a refund, soon after ordering",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "Oak Longevity Holdings Corp., trading as Oak"],
    ["Online visit", "A short online health form, reviewed by a US-licensed provider. No video call needed."],
    ["Pharmacy", "Oak says a licensed US pharmacy fills every prescription; Weight Loss Rankings reports Oak names InnovaScript Pharmacy."],
    ["Where it’s available", "Oak’s home page says it’s licensed in all 50 states; its terms mention 45 states."],
    ["Billing", "No charge until a provider approves treatment. Plans of 1, 3, 6 or 12 months."],
    ["Refunds", "None once a provider has approved an order or refill."],
    ["Insurance", "Not needed and not used."],
    ["Contact", "care@oaklovesyou.com or (435) 244-7757"],
  ],
  alternatives: ["bluechew", "hims"],
  sections: (p, h) => {
    const max = h.provider("bluechew").products.find((x) => x.id === "bc-max");
    const mints = h.provider("hims").products.find((x) => x.id === "hims-mints");
    return `
<h2>What Oak is</h2>
<p>Oak is a US online clinic run by Oak Longevity Holdings Corp. Most of its business is weight loss: its home page leads with compounded GLP-1 medication, then lists ED treatment, NAD+ for “longevity”, hair and skin treatments, menopause care and peptide therapy. ED is one product line among many, not the company’s focus.</p>
<p>For ED, Oak sells three things: <strong>OakMax</strong>, its own compounded tablet, and FDA-approved generic <strong>sildenafil</strong> (the active ingredient in Viagra) and <strong>tadalafil</strong> (the active ingredient in Cialis), with tadalafil available as an as-needed or a low daily dose.</p>
<ul class="product-list">
${h.products}
</ul>

<h2>What is OakMax?</h2>
<p>OakMax is a tablet that dissolves in your mouth, no water needed, combining sildenafil and tadalafil. Sildenafil usually starts working sooner and wears off sooner; tadalafil lasts longer. Putting both in one dose is meant to give you a bit of each.</p>
<p>Three things to know before you choose it:</p>
<ul>
<li><strong>It’s compounded.</strong> A pharmacy makes OakMax for each patient. Oak’s own footer says compounded medications, including OakMax, are not FDA-approved, and that the FDA does not verify their safety, effectiveness or quality. Sildenafil and tadalafil are each well studied on their own; ready-made combinations of the two haven’t been through FDA review.</li>
<li><strong>Oak doesn’t publish the doses.</strong> Its ED page doesn’t say how much sildenafil or tadalafil is in an OakMax tablet, or how many tablets a month you get. Your provider sets the strength after the online visit.</li>
<li><strong>It isn’t unique.</strong> BlueChew MAX (${h.range(max.perDose)} a dose) and Hims Hard Mints (${h.range(mints.perDose)} a dose) also combine sildenafil and tadalafil in one compounded dose. Unlike Oak, both publish a price per dose.</li>
</ul>
<p>Oak lists the usual side effects of ED medicines: headache, flushing and a stuffy nose. Like every sildenafil or tadalafil product, OakMax must never be taken with nitrates, and it can interact with some blood pressure medicines.</p>

<h2>How much does Oak cost?</h2>
<p>OakMax starts at <strong>$79 a month</strong>, but only on the 3-month plan, billed as $237 up front. Oak’s tablet plans for generic sildenafil and tadalafil start at <strong>$119 a month</strong>. Oak says you see your exact price before checkout, and Weight Loss Rankings reports that the price at checkout rises with the dose.</p>
<p>Because Oak doesn’t publish doses or tablet counts, you can’t work out a price per dose before you start, which makes Oak harder to compare than most services. The generic tablet plans look expensive next to the alternatives: Hims lists generic sildenafil from about $4 a dose, and pharmacies charge a dollar or two a tablet. See <a href="/cost/sildenafil">what sildenafil costs</a> or use the <a href="/cost">cost calculator</a> to check against how often you’d use it.</p>

<h2>How the online visit works</h2>
<ol>
<li>You fill in a short online health form. Oak calls it a 2-minute assessment.</li>
<li>A US-licensed provider reviews it. Weight Loss Rankings reports that no video call is needed and approval can come within hours.</li>
<li>Your card isn’t charged unless the provider approves treatment. If they don’t, any hold is released.</li>
<li>A US pharmacy fills the prescription and ships it in plain packaging. Oak says it arrives in a few days but doesn’t list a shipping fee or a delivery time.</li>
</ol>
<p>After that, refills follow your plan, and you can message your provider through Oak’s portal.</p>

<h2>Cancellation, refunds and the fine print</h2>
<p>This is where Oak needs the most care. Its terms of use say:</p>
<ul>
<li>Oak keeps filling prescriptions and charging your card until you cancel, through the patient portal, by email or by phone.</li>
<li>A 1-month plan can be cancelled before its next charge at no cost.</li>
<li>Cancelling a 3-month plan early means paying the rest of the 3 months, in one payment, for supply already shipped. Weight Loss Rankings summarizes this differently, as no fee before the next charge, so check before you sign up.</li>
<li>Cancelling a 6- or 12-month plan early means paying back the discount, up to one 3-month payment.</li>
<li>Once a provider approves an order or refill, it’s final: no refund, even if you cancel or try to stop the package.</li>
</ul>
<p>The terms also contradict themselves. They name three different companies (Oak Longevity Holdings Corp., Leaf Longevity Holdings Corp. and Oaklovesyou LLC), say Oak serves 45 states while the home page says all 50, and still contain an unfilled placeholder where a customer service address should be. None of that means Oak isn’t legitimate, but it’s sloppier than the bigger services.</p>

<h2>Is Oak legit?</h2>
<p>The signs are mostly reassuring:</p>
<ul>
<li>You need an online visit, and a US-licensed provider decides whether to prescribe. That’s how legitimate telehealth works.</li>
<li>Oak displays a LegitScript certification seal. LegitScript certifies online pharmacies and telehealth services. Weight Loss Rankings couldn’t confirm the certification in LegitScript’s lookup, so check it yourself from the seal on Oak’s site.</li>
<li>Weight Loss Rankings found no FDA warning letters against Oak Longevity Holdings Corp.</li>
<li>Oak’s Trustpilot profile showed 4.4 out of 5 from 54 reviews as of September 2026, per Weight Loss Rankings. Most reviews are about weight loss, not ED.</li>
</ul>
<p>Oak is newer and smaller than BlueChew or Hims, and much less transparent about OakMax doses. If that matters to you, the alternatives below publish more.</p>`;
  },
  faq: [
    ["Is OakMax FDA-approved?", "No. OakMax is a compounded medication. Oak’s own site says compounded medications, including OakMax, are not FDA-approved and that the FDA doesn’t verify their safety, effectiveness or quality. Oak’s generic sildenafil and tadalafil tablets are FDA-approved."],
    ["How much does OakMax cost?", "From $79 a month on the 3-month plan, billed as $237 up front. The price depends on your dose, and Oak shows your exact price before checkout. Generic tablet plans start at $119 a month."],
    ["What’s in OakMax?", "Sildenafil and tadalafil, the active ingredients in Viagra and Cialis, in one tablet that melts in the mouth. Oak doesn’t publish the amount of each; your provider sets the strength."],
    ["Is Oak legit?", "Oak is a real US company that requires an online visit with a US-licensed provider before prescribing, and it displays a LegitScript seal. Its terms are inconsistent in places, so read them before you choose a longer plan."],
    ["Can I cancel Oak?", "Yes, through the patient portal, by email or by phone. A 1-month plan cancels free before its next charge. Cancelling longer plans early can cost extra, and approved orders can’t be refunded."],
    ["Does Oak take insurance?", "No. Oak says no insurance is required, and its prices are what you pay."],
  ],
  sources: [
    { title: "Oak: online ED treatment", url: "https://www.oaklovesyou.com/sexual-health" },
    { title: "Oak: home page", url: "https://www.oaklovesyou.com/" },
    { title: "Oak: terms of use", url: "https://www.oaklovesyou.com/terms-of-use" },
    { title: "Weight Loss Rankings: Oak review (prices verified December 2026)", url: "https://www.weightlossrankings.org/reviews/oak" },
    { title: "Trustpilot: Oak Longevity reviews", url: "https://www.trustpilot.com/review/oaklovesyou.com" },
    { title: "FDA: compounding and the FDA, questions and answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
  ],
};
