// Strut Health review. Facts checked 2026-12-22 on Strut's own product pages, terms, refund policy, FAQ and help centre, the FDA's February 2026 warning letter, Trustpilot, the BBB and published reviews.
export default {
  provider: "strut-health",
  published: "2026-12-22",
  updated: "2026-12-22",
  title: "Strut Health Review: ED Prices, Pros, Cons | Rise Not Fall",
  h1: "Strut review",
  description:
    "Strut Health sells generic sildenafil from $1.60 a dose and SuperStrut, a compounded 4-in-1 tablet. Prices, the FDA letter, refunds and the catches.",
  lead: "Strut Health is a Dallas-based telehealth company that sells FDA-approved generic sildenafil and tadalafil at low prices per dose, plus compounded blends: SuperStrut, a four-drug tablet that dissolves under the tongue, and ParoxetineRx for ED and lasting longer. Here’s what you get, what it costs and the fine print.",
  verdict: {
    text: "Strut is worth a look if you want FDA-approved generic sildenafil or tadalafil at a low, clearly published price per dose, or a compounded tablet under the tongue at under $10. The catches: it doesn’t name its pharmacy, orders can’t be refunded once the pharmacy has processed them, its own pages disagree on which states it serves, and in February 2026 the FDA warned it about how it marketed its compounded weight-loss drugs (not its ED products). If you want only FDA-approved tablets from a larger service, compare Rex MD; for other compounded blends, look at BlueChew or Rugiet.",
    goodFor: [
      "You want generic sildenafil or tadalafil and like seeing the price for every strength before you start",
      "You’re curious about a compounded tablet under the tongue and want to know its exact doses",
      "You want ED and lasting-longer help in one compounded capsule",
    ],
    skipIf: [
      "You want to know which pharmacy fills your prescription",
      "You want the option of a refund after your order is processed",
      "You want a company with no recent FDA warning letter",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "Strut Health, LLC, Dallas, Texas; care through Titan Health, P.A., its terms say"],
    ["Online visit", "Free questionnaire reviewed by a US-licensed provider; some states need messaging, a phone or a video call"],
    ["Pharmacy", "Not named; Strut says “a U.S. licensed pharmacy”. Its terms say you can choose which pharmacy receives a prescription."],
    ["Where it’s available", "Sources disagree: Strut’s FAQ says every state except Arkansas (as of September 2024); a help-centre list dated March 2022 names 37 states and DC, with no ED in Minnesota or South Carolina."],
    ["Shipping", "Free and discreet, Strut says. A Trustpilot reviewer (July 2026) says refills were charged $15."],
    ["Refunds", "None once medicine leaves the pharmacy, or for cancellations after the pharmacy has processed the order"],
    ["Insurance", "Not accepted"],
    ["Contact", "1-833-787-8824 or care@struthealth.com, Mon–Fri 9am–5pm ET"],
  ],
  alternatives: ["bluechew", "rugiet", "rex-md"],
  sections: (p, h) => {
    const gold = h.provider("bluechew").products.find((x) => x.id === "bc-gold");
    const goLong = h.provider("rugiet").products.find((x) => x.id === "rugiet-golong");
    const rexSil = h.provider("rex-md").products.find((x) => x.id === "rexmd-sil");
    return `
<h2>What Strut Health is</h2>
<p>Strut Health is a US telehealth company based at 701 Commerce St in Dallas. Its terms name the company as Strut Health, LLC, and say medical care comes from Titan Health, P.A. and its affiliates, whose providers are independent of Strut. A June 2020 press release described Strut as “newly launched” and physician-founded by Dr. Simal Patel, who is named as chief executive in the FDA’s 2026 letter to the company.</p>
<p>Besides ED, Strut treats hair loss, skin, weight, testosterone and women’s sexual health. Many of its products are compounded (mixed to order by a pharmacy), and compounded medicines are not FDA-approved, as Strut’s own pages say. For ED it lists two FDA-approved generic tablets and three compounded blends.</p>
<ul class="product-list">
${h.products}
</ul>

<h2>The ED medicines</h2>
<ul>
<li><strong>Generic sildenafil</strong> is the active ingredient in Viagra. Strut sells 25, 50 and 100 mg tablets and calls them FDA-approved, not compounded. Its page says to take a dose about 30 minutes before sex.</li>
<li><strong>Generic tadalafil</strong> is the active ingredient in Cialis, in 5, 10 or 20 mg, taken as needed or once a day. Strut’s pricing table shows each dose made up of 5 mg tablets: one for 5 mg, two for 10 mg and four for 20 mg. Strut says tadalafil can work in as little as 30 minutes and last up to 36 hours.</li>
<li><strong>SuperStrut</strong> is a compounded, mint-flavoured tablet that dissolves under the tongue. Strut publishes three strengths: Low (tadalafil 15 mg, vardenafil 5 mg, apomorphine 2 mg, oxytocin 100 IU), Medium (tadalafil 21 mg, vardenafil 10 mg, apomorphine 2 mg, oxytocin 100 IU) and High (tadalafil 22 mg, vardenafil 15 mg, apomorphine 3 mg, oxytocin 200 IU). Strut says some men may respond 15 to 30 minutes after a dose; that’s the company’s claim, not a trial result.</li>
<li><strong>ParoxetineRx</strong> is a compounded capsule for ED and lasting longer. The basic versions combine paroxetine (20 or 40 mg) with tadalafil 20 mg. ParoxetineRx Max 2.0 adds sildenafil and apomorphine to paroxetine and tadalafil, and the Double version doubles every dose. Strut says most men feel effects within one to three hours.</li>
</ul>
<p>Tadalafil, sildenafil and vardenafil are FDA-approved ED medicines on their own. The extras aren’t: MedlinePlus lists apomorphine injection for Parkinson’s disease, oxytocin injection for labor contractions, and paroxetine for depression and anxiety disorders, not early ejaculation. SuperStrut and ParoxetineRx are compounded and not FDA-approved, and no large trial has tested these blends.</p>
<p>Strut Mojo, a compounded enclomiphene capsule with optional low-dose tadalafil ($79–$119 a month), is marketed for testosterone, so we haven’t listed it as an ED treatment.</p>
<p>A clinician decides which medicine and dose suit you. None of these can be taken with nitrates or “poppers”, and an erection lasting more than four hours needs emergency care.</p>

<h2>How much does Strut Health cost?</h2>
<p>On December 22, 2026, Strut’s product pages listed:</p>
<ul>
<li><strong>Generic sildenafil:</strong> sold only as a 90-day supply of 30 doses: $48 (25 mg, $1.60 a dose), $96 (50 mg, $3.20) or $144 (100 mg, $4.80)</li>
<li><strong>Generic tadalafil:</strong> 10 doses for 30 days at $30 (5 mg), $60 (10 mg) or $120 (20 mg); or 30 doses for 90 days at $72, $144 or $288. That’s $2.40 to $9.60 a dose on the 90-day supply, or $3 to $12 on the 30-day one.</li>
<li><strong>SuperStrut:</strong> 10 tablets, a 30-day supply, for $79 (Low), $89 (Medium) or $99 (High), about $7.90 to $9.90 a tablet</li>
<li><strong>ParoxetineRx:</strong> $49 or $69 for a 30-day supply; Max 2.0 $99 and Max 2.0 Double $139. Strut says final pricing is confirmed after the consultation.</li>
</ul>
<p>Strut says the price includes the visit, follow-ups and shipping, and you pay only if prescribed. It doesn’t take insurance, and its FAQ says card issuers may reject HSA or FSA payments.</p>
<p>Two gaps. Tadalafil is sold for daily use, but the 30-day supply is 10 doses and no daily price is shown (Innerbody listed daily 5 mg at $90 a month in October 2024), so ask first. And a Trustpilot reviewer wrote in July 2026 that refills were charged $15 shipping, which Strut’s pages don’t mention.</p>
<p>How that compares: Rex MD lists generic sildenafil at ${h.range(rexSil.perDose)} a dose; BlueChew GOLD, also compounded with apomorphine and oxytocin, costs ${h.range(gold.perDose)}; Rugiet Go Long, an ED and lasting-longer blend, ${h.range(goLong.perDose)}. Check <a href="/cost/sildenafil">what sildenafil costs</a> and <a href="/cost/tadalafil">what tadalafil costs</a> at pharmacies, or use the <a href="/cost">cost calculator</a>.</p>

<h2>How the online visit works</h2>
<ol>
<li>You answer a short health questionnaire; Strut says creating an account verifies your identity.</li>
<li>A US-licensed provider reviews it and decides whether to prescribe. Strut doesn’t say whether they are doctors or nurse practitioners. Depending on your state, its FAQ says, the visit may also need secure messaging, a phone call or a video call.</li>
<li>The pharmacy ships in discreet packaging. Strut’s help centre says compounded orders generally ship two to three business days after approval.</li>
</ol>
<p>Strut says it checks in a few days after you start, follow-ups are free and you can message your provider.</p>

<h2>Cancellation, refunds and the fine print</h2>
<ul>
<li><strong>Auto-refill.</strong> Strut’s terms say prescriptions are subscriptions: the full price is charged every 30 or 90 days until you pause or cancel.</li>
<li><strong>Cancelling.</strong> Strut’s help centre (October 2026) says to cancel in your account at least 48 hours before a refill processes; a processed refill can’t be cancelled or refunded. Its terms say to email care@struthealth.com instead. Doing both is safest.</li>
<li><strong>Refunds.</strong> Strut’s refund policy, last modified September 21, 2021, says medicines can’t be returned or refunded once they leave the pharmacy, and there’s no refund if you cancel after the pharmacy has processed your order. Defective or damaged items are replaced if you report them within two weeks of delivery.</li>
<li><strong>Disputes</strong> go to binding arbitration in Dallas, with a class-action waiver and no opt-out.</li>
</ul>

<h2>Is Strut Health legit?</h2>
<p>It passes our listing checks, with one warning to know about:</p>
<ul>
<li>A US-licensed provider reviews each patient before prescribing, Strut says.</li>
<li>Strut’s footer shows a LegitScript seal linking to a verification page for struthealth.com, and The Rx Index (April 2026) also reports LegitScript certification. LegitScript certifies online pharmacies and telehealth services. We couldn’t check LegitScript’s database directly, so use the seal’s link yourself.</li>
<li>Strut doesn’t name its pharmacy; its 2020 launch release described an unnamed “triple accredited” compounding partner.</li>
<li><strong>FDA warning letter.</strong> On February 20, 2026, the FDA sent Strut Health a warning letter about its compounded semaglutide and tirzepatide (weight-loss drugs). The FDA said Strut’s website showed “Strut” on product labels, suggesting Strut was the compounder, and made claims implying the drugs were FDA-approved. The letter doesn’t mention Strut’s ED products. We found no close-out letter on December 22, 2026.</li>
<li>Trustpilot showed 3.6 out of 5 from 790 reviews, 20% of them one-star, on a page read on December 22, 2026 whose newest reviews were from July 2026; The Rx Index reported 3.4 from 759 reviews in April 2026. Recent low ratings describe refill delays, unshipped orders and unanswered cancellation emails; high ratings praise quick replies and fair prices.</li>
<li>Sources disagree on the BBB. A copy of Strut’s BBB profile from December 14, 2026 showed a D- rating, not accredited, with 12 complaints in three years and one complaint unanswered. The Rx Index reported a B+ with nine complaints in April 2026.</li>
</ul>
<p>Strut has some of the lowest published prices for generic sildenafil and tadalafil. The trade-offs: an unnamed pharmacy, strict refunds, conflicting state lists, mixed reviews and a recent FDA warning about how it marketed other compounded drugs.</p>`;
  },
  faq: [
    ["Is Strut Health legit?", "It appears so. Strut Health, LLC is based in Dallas, a US-licensed provider reviews each patient, and its site shows a LegitScript seal. In February 2026 the FDA warned it about how it marketed compounded weight-loss drugs; that letter doesn’t mention its ED products. It doesn’t name its pharmacy."],
    ["Is SuperStrut FDA-approved?", "No. SuperStrut is a compounded tablet of tadalafil, vardenafil, apomorphine and oxytocin. Compounded medicines aren’t FDA-approved, and apomorphine and oxytocin aren’t approved ED treatments. Strut’s generic sildenafil and tadalafil tablets are FDA-approved."],
    ["How much does Strut Health cost?", "On December 22, 2026, Strut listed generic sildenafil at $48–$144 for 30 doses (a 90-day supply), generic tadalafil from $30 for 10 doses, SuperStrut at $79–$99 for 10 tablets and ParoxetineRx from $49 a month. Strut says the visit and shipping are free."],
    ["Can I cancel Strut Health and get a refund?", "You can cancel in your account at least 48 hours before a refill processes, Strut’s help centre says; its terms say to email care@struthealth.com. Its refund policy says there are no refunds once the pharmacy has processed your order."],
  ],
  sources: [
    { title: "Strut Health: sexual health treatments", url: "https://www.struthealth.com/mens-sexual-health" },
    { title: "Strut Health: SuperStrut", url: "https://www.struthealth.com/sexual-health/super-strut" },
    { title: "Strut Health: sildenafil", url: "https://www.struthealth.com/sexual-health/sildenafil" },
    { title: "Strut Health: tadalafil", url: "https://www.struthealth.com/sexual-health/tadalafil" },
    { title: "Strut Health: ParoxetineRx", url: "https://www.struthealth.com/sexual-health/paroxetine" },
    { title: "Strut Health: Strut Mojo", url: "https://www.struthealth.com/mens-sexual-health/strut-mojo" },
    { title: "Strut Health: how it works", url: "https://www.struthealth.com/how-it-works" },
    { title: "Strut Health: FAQ", url: "https://www.struthealth.com/faq" },
    { title: "Strut Health: terms and conditions", url: "https://www.struthealth.com/terms-and-conditions" },
    { title: "Strut Health: refund policy (last modified September 21, 2021)", url: "https://www.struthealth.com/refund-policy" },
    { title: "Strut Health help centre: can I cancel my subscription?", url: "https://support.struthealth.com/hc/en-us/articles/4413534799131-Can-I-cancel-my-subscription" },
    { title: "Strut Health help centre: what states do you ship to?", url: "https://support.struthealth.com/hc/en-us/articles/4413534733467-What-states-do-we-you-ship-to" },
    { title: "Strut Health help centre: when will my order ship?", url: "https://support.struthealth.com/hc/en-us/articles/4415354181787-After-I-place-an-order-when-will-my-order-ship" },
    { title: "FDA: warning letter to Strut Health, LLC dba Strut (February 20, 2026)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/strut-health-llc-dba-strut-721448-02202026" },
    { title: "Business Wire: Strut Health launch release (June 24, 2020)", url: "https://www.businesswire.com/news/home/20200624005272/en/Physician-Founded-Strut-Health-Elevates-and-Disrupts-the-Digital-Healthcare-Clinic-Experience" },
    { title: "The Rx Index: Strut Health reviews (April 2026)", url: "https://therxindex.com/guides/strut-health-weight-loss-reviews/" },
    { title: "Innerbody: Strut Health review (October 2024)", url: "https://www.innerbody.com/strut-health-reviews" },
    { title: "MedlinePlus: apomorphine injection", url: "https://medlineplus.gov/druginfo/meds/a604020.html" },
    { title: "MedlinePlus: oxytocin injection", url: "https://medlineplus.gov/druginfo/meds/a682685.html" },
    { title: "MedlinePlus: paroxetine", url: "https://medlineplus.gov/druginfo/meds/a698032.html" },
    { title: "Trustpilot: Strut Health reviews", url: "https://www.trustpilot.com/review/strutyours.com" },
    { title: "BBB: Strut Health, LLC", url: "https://www.bbb.org/us/tx/dallas/profile/compounding-pharmacy/strut-health-llc-0875-91222672" },
  ],
};
