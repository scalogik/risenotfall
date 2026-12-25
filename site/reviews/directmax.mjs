// DirectMeds (DirectMax) review. Facts checked 2026-12-25 on DirectMeds' own DirectMax pages, sexual-health page, reviews page and terms (updated December 2, 2026), two paid Direct Meds press releases on Newswire (October and November 2026), the FDA warning letter of September 9, 2025 (compounded semaglutide and tirzepatide, not ED products), WeightLossRankings, RatingFacts, Consumer Health Digest, Trustpilot, the EMA's Uprima page and the Apokyn label on Drugs.com.
export default {
  provider: "directmax",
  published: "2026-12-25",
  updated: "2026-12-25",
  title: "DirectMax Review: ED Prices, Pros and Cons | Rise Not Fall",
  h1: "DirectMax review: DirectMeds’ three-ingredient ED tablet",
  description:
    "DirectMax from DirectMeds is a compounded sildenafil, tadalafil and apomorphine tablet that dissolves under the tongue. Real prices, fine print and catches.",
  lead: "DirectMax 3-in-1 is the ED treatment sold by DirectMeds (also written Direct Meds), an online clinic best known for compounded weight-loss drugs. It combines sildenafil, tadalafil and apomorphine in a tablet that dissolves under the tongue. Here’s what’s in it, what it really costs, how the visit works and what the fine print says.",
  verdict: {
    text: "DirectMax is one of several compounded three-ingredient blends sold online, with the same active ingredients as Rugiet Ready and BraveRx Surge Max. DirectMeds names a pharmacy, shows a LegitScript seal and includes the consult. But it doesn’t publish the strength of any ingredient, its own figures disagree on price (an advertised $8.78–$10.78 a dose against $119–$229 a month for 6–20 doses), its terms rule out refunds on medication you’ve received, and the FDA warned it in 2025 over claims for its weight-loss drugs. If you want FDA-approved medicine, Hims, Ro or Strut Health cost far less a dose; if you want a blend, compare the price at checkout with Rugiet and BraveRx.",
    goodFor: [
      "You want sildenafil, tadalafil and apomorphine in one tablet that dissolves under the tongue",
      "You already use DirectMeds for weight loss or other care and want ED treatment on the same account",
      "You want the consult included, no membership fee and free, fast shipping",
    ],
    skipIf: [
      "You only want FDA-approved medicine, or want to know your dose in milligrams before you pay",
      "You want a clear monthly price and a refund policy that covers medication you’ve received",
      "You’d rather avoid apomorphine, which isn’t FDA-approved for ED",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "DirectMeds (Direct Meds). Its site gives 1321 Upland Dr., PMB 4059, Houston, Texas; the FDA’s 2025 letter went to directmeds.com, Inc. in Bluffdale, Utah, and its BBB profile is under Direct Meds LLC, Salt Lake City."],
    ["Online visit", "An online medical intake form reviewed by a licensed medical provider, who decides whether to prescribe and which strength, DirectMeds says. Consult included."],
    ["Pharmacy", "CraftedRx, a compounding pharmacy in Warrenton, Missouri, is named on DirectMeds’ DirectMax product page; its terms say pharmacies may vary by location. LegitScript seal shown."],
    ["Where it’s available", "No state list published. The terms say it serves only states where it operates, and you must be in your shipping state during the consult."],
    ["Billing", "Renews every 30 days with notice 5–7 days before each charge, the terms say; monthly or 3-month plans."],
    ["Refunds", "No refunds on medication you’ve received; returns only for wrong, damaged or unshipped orders or if a DirectMeds doctor denies treatment, with a $35 disposal fee on returned medication (terms, December 2, 2026)"],
    ["Shipping", "Free, in plain packaging, delivered in 1–2 days, DirectMeds says"],
    ["Contact", "(888) 696-7176, help@directmeds.com, support.directmeds.com"],
  ],
  alternatives: ["rugiet", "braverx", "medvi-quad"],
  sections: (p, h) => {
    const ready = h.provider("rugiet").products.find((x) => x.id === "rugiet-ready");
    const surge = h.provider("braverx").products.find((x) => x.id === "brave-surgemax");
    const strutTad = h.provider("strut-health").products.find((x) => x.id === "strut-tad");
    const himsSil = h.provider("hims").products.find((x) => x.id === "hims-sil");
    return `
<h2>What DirectMeds is</h2>
<p>DirectMeds is a US telehealth company that sells prescription treatments online with upfront pricing. Most of its catalogue is compounded weight-loss medicine, plus hair, skin, hormone and wellness products. DirectMax is its only ED treatment.</p>
<p>Its terms say DirectMeds runs the platform, independent medical groups and providers make prescribing decisions, and licensed third-party compounding pharmacies fill prescriptions. The company details don’t all match: the site footer gives a Houston, Texas mailbox address, the FDA wrote to directmeds.com, Inc. in Bluffdale, Utah, its BBB profile is listed as Direct Meds LLC in Salt Lake City, and its terms send disputes to arbitration in Salt Lake City under Utah law.</p>
<ul class="product-list">
${h.products}
</ul>

<h2>What’s in DirectMax</h2>
<p>DirectMeds says DirectMax 3-in-1 “combines sildenafil, tadalafil, and apomorphine”:</p>
<ul>
<li><strong>Sildenafil</strong>, the active ingredient in Viagra.</li>
<li><strong>Tadalafil</strong>, the active ingredient in Cialis.</li>
<li><strong>Apomorphine</strong>, a dopamine agonist. In the US it’s approved for Parkinson’s disease (as Apokyn, an injection), not for ED. In Europe, apomorphine was approved for ED as Uprima in 2001; the company didn’t renew the licence, and it expired in 2006, the European Medicines Agency says.</li>
</ul>
<p>It comes as a rapid-dissolve tablet you place under the tongue, in low, medium or high strength, in packs of 6, 10 or 20. A licensed provider decides which strength suits you, DirectMeds says. It doesn’t publish how many milligrams of each ingredient any strength contains, and neither do the two press releases issued for it.</p>
<p>Three things to know:</p>
<ul>
<li><strong>It’s compounded.</strong> DirectMeds’ product page calls DirectMax “a prescription-only compounded medication”, and its footer says compounded medications are not FDA-approved. Sildenafil and tadalafil are each FDA-approved as standard tablets, but this compounded blend is not FDA-approved, and the FDA hasn’t reviewed it for safety or effectiveness.</li>
<li><strong>The speed claims are the company’s.</strong> DirectMeds says DirectMax typically works within 15 minutes or less and lasts 24–36 hours. Its landing page also claims it “lasts 3x longer” and is “3x more effective” than generics, without citing a study. We found no published trial of this blend.</li>
<li><strong>Safety.</strong> DirectMeds lists headache, flushing, a stuffy nose, indigestion, dizziness, back or muscle aches, nausea, temporary vision changes and mild irritation under the tongue as side effects. Its landing page warns not to take ED medicines with nitrates or riociguat, and to get emergency care for an erection lasting more than 4 hours. Separately, the FDA label for Apokyn says apomorphine must not be used with anti-nausea medicines such as ondansetron, and warns of nausea, low blood pressure and fainting. A clinician decides whether DirectMax is right for you, so tell them about every medicine you take. Never take ED medicine with nitrates or “poppers”.</li>
</ul>

<h2>How much does DirectMax cost?</h2>
<p>This is the hardest part to pin down, because DirectMeds’ own figures disagree.</p>
<ul>
<li><strong>Advertised per dose:</strong> DirectMeds’ pages, read in December 2026, list $8.78 a dose (low strength), $9.28 (medium) and $10.78 (high), with promotions “as low as $7.45 per dose”. They say your exact price appears after the questionnaire.</li>
<li><strong>One-month packs:</strong> a paid press release issued for Direct Meds in October 2026 lists low strength at $119 for 6 doses, $159 for 10 and $189 for 20; medium at $149, $169 and $199; and high at $169, $199 and $229. That’s about $19.83 a dose for 6 low-strength doses and $28.17 for 6 high-strength ones; only the 20-dose packs come near the advertised price.</li>
<li><strong>3-month bundle:</strong> the same release lists first-month prices of $67–$161, without saying what later months cost. DirectMeds’ product page showed $79 for the first month, then “$119.00 every month until canceled”.</li>
</ul>
<p>DirectMeds says the consult and shipping are included and there’s no membership fee. Its sexual-health page says “No Monthly Memberships” while its FAQ talks about cancelling “a membership option”, so read the plan at checkout carefully, including how often it renews.</p>
<p>How that compares: Rugiet lists Ready, with the same three ingredients, at ${h.range(ready.perDose)} a dose, and BraveRx Surge Max costs ${h.range(surge.perDose)}. For FDA-approved generics, Strut Health lists tadalafil at ${h.range(strutTad.perDose)} a dose and Hims sildenafil at ${h.range(himsSil.perDose)}. See <a href="/cost/tadalafil">what tadalafil costs</a> at pharmacies, or use the <a href="/cost">cost calculator</a>.</p>

<h2>How the online visit works</h2>
<ol>
<li>You fill in a secure online medical intake form. You must be in the same state as your shipping address when you do, the terms say.</li>
<li>A licensed medical provider reviews it and decides whether to prescribe and at which strength, DirectMeds says. Its pages describe an intake form, not a required video call.</li>
<li>If you’re prescribed DirectMax, a compounding pharmacy fills it and ships it free in plain packaging. DirectMeds says delivery takes 1–2 days.</li>
<li>Plans then renew every 30 days. DirectMeds says it sends a notice 5–7 days before each charge.</li>
</ol>

<h2>Cancellation, refunds and the fine print</h2>
<ul>
<li><strong>Cancelling.</strong> You can cancel a subscription any time by turning off auto-refill in the patient portal or contacting support, the terms say. A Direct Meds press release says auto-refill can be turned off up to 48 hours before the next charge.</li>
<li><strong>Orders.</strong> A prescription order can be cancelled within 24 hours only if it hasn’t reached the provider network; after that it generally can’t be.</li>
<li><strong>Refunds.</strong> The terms (updated December 2, 2026) say there are no refunds for medication you’ve received. Returns are accepted only for wrong, damaged or unshipped medication, products that don’t meet safety standards, or medication a DirectMeds doctor denies, with a $35 disposal fee on returned medication, and problems must be reported within 48 hours of delivery.</li>
<li><strong>Mixed messages.</strong> A DirectMax landing page shows “100% refundable” and a “Performance Guarantee” without terms. Go by the written terms.</li>
<li><strong>Disputes.</strong> Binding individual arbitration in Salt Lake City, Utah, with no class actions or jury trials.</li>
</ul>

<h2>Is DirectMeds legit?</h2>
<p>It passes our listing checks, with real caveats:</p>
<ul>
<li>A licensed provider reviews an intake form before prescribing, DirectMeds says, as legitimate telehealth should.</li>
<li>Its DirectMax product page names CraftedRx Compound Pharmacy in Warrenton, Missouri, which pharmacy directory RxLocal lists as a compounding pharmacy. The terms say pharmacies may vary by location.</li>
<li>DirectMeds’ pages show a LegitScript seal and call it “fully LegitScript-certified”. We couldn’t open LegitScript’s database to confirm, so use the seal’s link yourself.</li>
<li>On September 9, 2025, the FDA sent directmeds.com, Inc. a warning letter saying its website made false or misleading claims about compounded semaglutide and tirzepatide, including implying they were the same as FDA-approved drugs. The letter doesn’t mention ED products. WeightLossRankings still listed it as active, with no close-out letter, in December 2026.</li>
<li>Trustpilot showed 4.6 out of 5 from 16,023 reviews in the most recent copy we could read (October 2026), with 8% one-star; DirectMeds’ own reviews page now cites 16,099+. DirectMeds invites customers to review, Trustpilot says, and most reviews are about weight loss.</li>
<li>BBB customer reviews are far worse, and sources give different counts. WeightLossRankings (December 2026) reports BBB reviews averaging 1.12 out of 5 from 226, with complaints about surprise three-month charges; RatingFacts (August 2026) reported 1.11 out of 5 from 116 and that it isn’t BBB-accredited. We couldn’t open the BBB profile ourselves.</li>
</ul>
<p>DirectMeds is a real company, but for ED it asks you to accept an unpublished dose, prices that vary by source and strict refund terms. Much of the DirectMax coverage online is paid press releases.</p>`;
  },
  faq: [
    ["Is DirectMax legit?", "DirectMeds appears to be a real telehealth company: a licensed provider reviews an intake form before prescribing, its product page names a Missouri compounding pharmacy, and it shows a LegitScript seal. The FDA warned it in September 2025 about claims for its compounded weight-loss drugs, not DirectMax."],
    ["What is in DirectMax?", "DirectMeds says DirectMax 3-in-1 combines sildenafil, tadalafil and apomorphine in a tablet that dissolves under the tongue, in low, medium or high strength. It doesn’t publish the milligrams of each ingredient."],
    ["Is DirectMax FDA-approved?", "No. DirectMeds calls DirectMax a compounded medication, and compounded medications are not FDA-approved. Apomorphine is approved in the US for Parkinson’s disease, not ED."],
    ["How much does DirectMax cost?", "DirectMeds advertises $8.78–$10.78 a dose (December 2026), but a Direct Meds press release from October 2026 lists $119–$229 a month for 6–20 doses, about $9.45–$28 a dose. Check the price shown after the questionnaire."],
    ["How fast does DirectMax work?", "DirectMeds says it typically works within 15 minutes or less and that effects last 24–36 hours, and suggests taking it about 30 minutes before sex. These are the company’s claims; we found no published trial of the blend."],
    ["Can I get a refund from DirectMeds?", "Its terms say there are no refunds for medication you’ve received. Returns are accepted for wrong, damaged or unshipped orders or if a DirectMeds doctor denies treatment, with a $35 disposal fee on returned medication."],
  ],
  sources: [
    { title: "DirectMeds: DirectMax online prescription", url: "https://directmeds.com/products/directmax" },
    { title: "DirectMeds: DirectMax 3-in-1 product and pricing", url: "https://directmeds.com/portal/products/directmax-3-in-1" },
    { title: "DirectMeds: rapid-dissolve ED medication from DirectMax", url: "https://directmeds.com/dm-directmax/index-stc.php" },
    { title: "DirectMeds: sexual health treatments", url: "https://directmeds.com/solutions/sexual-health" },
    { title: "DirectMeds: terms and refund policy (updated December 2, 2026)", url: "https://directmeds.com/dmo/terms#refunds" },
    { title: "DirectMeds: reviews page", url: "https://directmeds.com/reviews" },
    { title: "FDA: warning letter to directmeds.com, Inc. dba DirectMeds (September 9, 2025)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/directmedscom-inc-dba-directmeds-716822-09092025" },
    { title: "WeightLossRankings: FDA warning letter #716822 status", url: "https://www.weightlossrankings.org/fda-warning-letters/directmedscom-inc-dba-directmeds-716822" },
    { title: "WeightLossRankings: Direct Meds review (December 2026)", url: "https://www.weightlossrankings.org/reviews/direct-meds" },
    { title: "RatingFacts: Direct Meds reviews (August 2026)", url: "https://ratingfacts.com/blogs/direct-meds-reviews-glp-1-legit" },
    { title: "Consumer Health Digest: DirectMeds ED review (December 2026; contains affiliate links)", url: "https://www.consumerhealthdigest.com/male-enhancement-reviews/directmeds-ed.html" },
    { title: "Newswire: DirectMax pricing 2026 (paid Direct Meds press release, October 2026)", url: "https://www.newswire.com/news/directmax-pricing-2026-looking-beyond-the-usual-ed-options-explore-direct-meds" },
    { title: "Newswire: DirectMax tablets 2026 (paid Direct Meds press release, November 2026)", url: "https://www.newswire.com/news/directmax-tablets-2026-exploring-rapid-dissolve-ed-treatment-online-what-does" },
    { title: "Trustpilot: Direct Meds reviews", url: "https://www.trustpilot.com/review/directmeds.com" },
    { title: "RxLocal: CraftedRx Compound Pharmacy, Warrenton, Missouri", url: "https://pharmacyfinder.rxlocal.com/pharmacyFinder/mo/warrenton/craftedrx" },
    { title: "European Medicines Agency: Uprima (apomorphine), withdrawn", url: "https://www.ema.europa.eu/en/medicines/human/EPAR/uprima" },
    { title: "Drugs.com: Apokyn (apomorphine) prescribing information", url: "https://www.drugs.com/pro/apokyn.html" },
  ],
};
