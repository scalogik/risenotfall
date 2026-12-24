// Maximus review. Facts checked 2026-12-24 on Maximus's own ED page, "official information" page and terms of use, the FDA warning letter of June 8, 2026, and published reviews (Innerbody, Men's Health Watchdog, Hairloss Compare, TRT Compare, Lindy Health, Alpha Health Finder, Rugiet's blog). The FDA letter covers compounded semaglutide and tirzepatide, not ED products.
export default {
  provider: "maximus",
  published: "2026-12-24",
  updated: "2026-12-24",
  title: "Maximus Review: ED Prices, Pros and Cons | Rise Not Fall",
  h1: "Maximus review: compounded ED treatment from a testosterone clinic",
  description:
    "Maximus (Maximus Tribe) prescribes compounded sildenafil, tadalafil, vardenafil and a combination from $35.99 a month. Prices, fine print and catches.",
  lead: "Maximus, also called Maximus Tribe, is a men’s health clinic best known for testosterone. It also prescribes compounded ED medicine, including vardenafil and a vardenafil + tadalafil combination that few rivals offer. Here’s what it costs, how the visit works and what the fine print says.",
  verdict: {
    text: "Maximus makes sense if you already use it for testosterone or other care, or you specifically want a compounded vardenafil + tadalafil combination on a month-to-month plan. For ED on its own it’s hard to judge before you pay: every option is compounded and not FDA-approved, Maximus doesn’t publish doses, tablet counts or the form for most plans, it doesn’t name its pharmacy, and its terms say payments aren’t refundable. If you want FDA-approved generics or a clear price per dose, Hims, Strut Health or Rex MD publish more.",
    goodFor: [
      "You already see Maximus for testosterone or other care and want ED medicine on the same account",
      "You want vardenafil, or a vardenafil + tadalafil combination, for daily or as-needed use",
      "You want a short online form, no lab test for ED, and month-to-month billing",
    ],
    skipIf: [
      "You only want FDA-approved medicine, not compounded",
      "You want to know your dose, tablet count and price per dose before you pay",
      "You want a provider that names its pharmacy and offers refunds",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "Maximus Health, Inc., trading as Maximus (Maximus Tribe), 2219 Main Street #347, Santa Monica, California; care from affiliated “Maximus Medical Group Practices”, its terms say"],
    ["Online visit", "An online questionnaire of about 5 minutes, reviewed by board-certified doctors, Maximus says. Innerbody (January 2026) says prescriptions can be issued without a video or phone call, though some states may require one."],
    ["Pharmacy", "Not named; Maximus says licensed US compounding pharmacies make the medicine. Its pages show a LegitScript seal."],
    ["Where it’s available", "Maximus’s ED page says all US states and DC; its terms limit service to states where it’s authorized, without a list."],
    ["Billing", "ED plans billed every 30 days and renew automatically, Maximus’s ED page says. No membership fee is listed."],
    ["Refunds", "Payments are non-refundable except as required by law or stated in its terms, Maximus’s terms say."],
    ["Shipping", "Free priority shipping, Maximus says"],
    ["Contact", "support@maximustribe.com; no phone number is listed on its ED page"],
  ],
  alternatives: ["bluechew", "hone-health", "strut-health"],
  sections: (p, h) => {
    const vmax = h.provider("bluechew").products.find((x) => x.id === "bc-vmax");
    const bcVar = h.provider("bluechew").products.find((x) => x.id === "bc-var");
    const strutTad = h.provider("strut-health").products.find((x) => x.id === "strut-tad");
    const himsSil = h.provider("hims").products.find((x) => x.id === "hims-sil");
    return `
<h2>What Maximus is</h2>
<p>Maximus is a US telehealth clinic run by Maximus Health, Inc. Its terms give an address in Santa Monica, California, and its “official information” page says it was founded in 2020 and is headquartered in Los Angeles, with S. Cameron Sepah, PhD, as founder and CEO. The terms say Maximus itself doesn’t provide medical care: affiliated medical practices, which it calls the Maximus Medical Group Practices, employ or contract the clinicians.</p>
<p>Most of Maximus’s business is testosterone. Its official information page lists testosterone protocols first, then weight loss, ED (which Maximus calls “blood flow”), hair, growth hormone peptides, a multivitamin and lab tests. ED is one line among several. For ED, Maximus lists four compounded medicines:</p>
<ul class="product-list">
${h.products}
</ul>

<h2>The ED medicines</h2>
<ul>
<li><strong>Vardenafil + tadalafil</strong> combines the active ingredients in Levitra and Cialis. Maximus offers it daily, as needed or as a microdose, and markets it for a fast start and a long duration, without giving times. Its FAQ calls it “formulated for safe daily use”.</li>
<li><strong>Tadalafil</strong>, the active ingredient in Cialis, daily, as needed or as a microdose.</li>
<li><strong>Vardenafil</strong>, the active ingredient in Levitra, as needed.</li>
<li><strong>Sildenafil</strong>, the active ingredient in Viagra, as needed. Maximus describes a 4–6 hour window.</li>
</ul>
<p>Three things to know before you choose:</p>
<ul>
<li><strong>They’re compounded.</strong> Maximus’s ED page says a licensed US pharmacy compounds the medicine, and that compounded medications are not approved or evaluated for safety, effectiveness or quality by the FDA. Sildenafil, tadalafil and vardenafil are each FDA-approved as standard tablets, but these compounded versions, and the combination, are not FDA-approved. Rugiet’s blog, written by a competitor, disagrees and says Maximus’s single medicines come from FDA-approved pharmacies; the FDA has told Maximus that compounding pharmacies are not “FDA-approved” (see below).</li>
<li><strong>Doses aren’t published.</strong> The only strength on the ED page is a 10 mg, four-dose starter plan, and the page doesn’t say which medicine it is. Its FAQ mentions 5 mg daily tadalafil. Innerbody (January 2026) reported microdoses of 2.5 mg vardenafil and 2.5–5 mg tadalafil. Your clinician sets the dose.</li>
<li><strong>The form isn’t clear.</strong> Maximus’s ED page doesn’t say whether you swallow the medicine or let it dissolve. Alpha Health Finder (June 2026) describes tablets under the tongue; Rugiet’s blog says swallowed tablets. Our tables show them as tablets you swallow, as Rugiet’s blog describes, but that isn’t confirmed: ask Maximus before you order if it matters to you.</li>
</ul>
<p>Maximus’s page lists the usual side effects (headache, flushing, a stuffy nose, indigestion, dizziness, back and muscle aches) and rare serious ones: an erection lasting more than four hours, sudden vision loss and very low blood pressure. It says vardenafil can affect heart rhythm (the QT interval) and that the medicines must not be taken with nitrates and need care with alpha-blockers. A clinician decides whether any of them is right for you. Never take ED medicine with nitrates or “poppers”, and an erection lasting more than four hours needs emergency care.</p>

<h2>How much does Maximus cost?</h2>
<p>On its ED page, read in December 2026, Maximus listed:</p>
<ul>
<li><strong>Starter plan:</strong> from $35.99 a month for four 10 mg doses on a 1-month plan. Men’s Health Watchdog works that out at about $9 a dose. The page doesn’t name the medicine.</li>
<li><strong>Sildenafil:</strong> from $49.99 a month.</li>
<li><strong>Tadalafil:</strong> from $53.99 a month.</li>
<li><strong>Vardenafil</strong> and <strong>vardenafil + tadalafil:</strong> from $59.99 a month each.</li>
</ul>
<p>All are billed every 30 days and renew automatically. The page lists free priority shipping and no membership fee. Except for the starter plan, Maximus doesn’t say how many doses a month the price buys, so you can’t work out a price per dose before you start.</p>
<p>Sources disagree on prices. Innerbody (January 2026) listed the combination at $99.99 a month at the lower dose and $149.99 at the higher dose on a 12-month plan billed annually, with month-to-month plans costing more. Rugiet’s blog gives a starting price of $44.99. Check the price at checkout.</p>
<p>How that compares: BlueChew lists compounded vardenafil at ${h.range(bcVar.perDose)} a dose and its vardenafil + tadalafil VMAX at ${h.range(vmax.perDose)}. For FDA-approved generics, Strut Health lists tadalafil at ${h.range(strutTad.perDose)} a dose and Hims sildenafil at ${h.range(himsSil.perDose)}. See <a href="/cost/tadalafil">what tadalafil costs</a> at pharmacies, or use the <a href="/cost">cost calculator</a>.</p>

<h2>How the online visit works</h2>
<ol>
<li>You fill in an online health questionnaire. Maximus says it takes about 5 minutes and needs no clinic or lab visit.</li>
<li>A clinician reviews it. Maximus says its doctors are board-certified; Innerbody says prescriptions can be issued without a video or phone call, though some states may require one. Maximus’s terms describe both live video and messaging, so you may be asked for a call.</li>
<li>If you’re prescribed treatment, a US compounding pharmacy ships it. Maximus says shipping is fast and discreet; Alpha Health Finder (June 2026) reported prescriptions within 24–48 hours and a first shipment 3–5 days after approval.</li>
<li>After that, Maximus says your doctor and care team monitor results and adjust treatment, with unlimited access through its app.</li>
</ol>
<p>Maximus sells lab panels for its testosterone care, but its ED page says no lab visit is needed for ED.</p>

<h2>Cancellation, refunds and the fine print</h2>
<ul>
<li><strong>Cancelling.</strong> Maximus’s ED page says you can cancel any time in your member account or by emailing support@maximustribe.com.</li>
<li><strong>Refunds.</strong> Its terms (updated September 30, 2026) say payments are non-refundable except as required by law or stated in the terms.</li>
<li><strong>Longer plans.</strong> The terms say savings plans renew for the same length at the then-current price unless you cancel before renewal, with 30 days’ notice, and that cancelling mid-term leaves you owing the remaining monthly fees. TRT Compare (December 2026) also says committed plans run to the end of their term with no partial refund. The ED page shows only a 1-month plan, but check what you’re signing up for.</li>
<li><strong>Disputes.</strong> The terms send disputes to binding arbitration, with no class actions. They name Broward County, Florida, for arbitration and Palm Beach County for court cases, which don’t match.</li>
</ul>

<h2>Is Maximus legit?</h2>
<p>It passes our listing checks, with some things to know:</p>
<ul>
<li>A clinician decides whether to prescribe after an online questionnaire, and an affiliated medical practice provides the care, Maximus says. That’s how legitimate telehealth works.</li>
<li>Maximus’s pages show a LegitScript seal. LegitScript certifies online pharmacies and telehealth services. We couldn’t check LegitScript’s database directly, and neither could TRT Compare or Hairloss Compare, so use the seal’s link yourself.</li>
<li>Maximus doesn’t name the pharmacy that fills your prescription.</li>
<li>On June 8, 2026, the FDA sent Maximus Health, Inc. a warning letter about false or misleading claims for its compounded semaglutide and tirzepatide (weight-loss) products, including calling its compounding pharmacies “FDA approved pharmacies”. The letter doesn’t mention ED products. A price-tracking site reported no close-out letter as of December 17, 2026.</li>
<li>Trustpilot showed 4.4 out of 5 from 1,140 reviews on December 23, 2026, per Hairloss Compare. Of the 20 newest one- and two-star reviews it read, 13 mentioned charges or cancelling, 10 late or missing deliveries and 10 slow customer service.</li>
<li>Sources disagree on its BBB grade. Hairloss Compare read B- with 21 complaints in three years (November 24, 2026) and Lindy Health B- with 19 (October 17, 2026); TRT Compare read A+ with 7 (November 23, 2026). Innerbody (January 2026) reported an F. None says Maximus is BBB-accredited.</li>
</ul>
<p>Maximus is a real, established clinic. For ED on its own, though, it publishes less about doses, form and pharmacy than the alternatives below, and its terms are strict on refunds.</p>`;
  },
  faq: [
    ["Is Maximus legit?", "It appears so. Maximus Health, Inc. is based in Santa Monica, a clinician reviews an online questionnaire before prescribing, and its pages show a LegitScript seal. The FDA sent it a warning letter in June 2026 about claims for its compounded weight-loss drugs, not its ED products."],
    ["Does Maximus sell ED medication?", "Yes. Maximus prescribes compounded sildenafil, tadalafil, vardenafil and a vardenafil + tadalafil combination, for daily, as-needed or microdose use. They are compounded and not FDA-approved."],
    ["How much does Maximus cost for ED?", "Maximus’s ED page (December 2026) lists a starter plan from $35.99 a month for four 10 mg doses, sildenafil from $49.99, tadalafil from $53.99, and vardenafil and the combination from $59.99, billed every 30 days. Innerbody (January 2026) listed the combination at $99.99–$149.99 a month, so check the price at checkout."],
    ["Is Maximus ED medicine FDA-approved?", "No. Maximus says its ED medicines are compounded by a licensed US pharmacy, and that compounded medications are not approved or evaluated by the FDA for safety, effectiveness or quality."],
    ["Do I need a lab test or a video call for ED?", "Maximus’s ED page says no lab visit is needed and the questionnaire takes about 5 minutes. Innerbody says prescriptions can be issued without a call, though some states may require one."],
    ["Can I cancel Maximus?", "Yes, in your member account or by emailing support@maximustribe.com, Maximus says. Its terms say payments are non-refundable, and cancelling a longer savings plan mid-term leaves you owing the remaining fees."],
  ],
  sources: [
    { title: "Maximus: vardenafil, tadalafil and sildenafil", url: "https://www.maximustribe.com/vardenafil-tadalafil-sildenafil-bloodflow" },
    { title: "Maximus: official information about Maximus", url: "https://www.maximustribe.com/official-information-about-maximus" },
    { title: "Maximus: terms of use (updated September 30, 2026)", url: "https://www.maximustribe.com/terms-of-use" },
    { title: "FDA: warning letter to Maximus Health, Inc. dba Maximus (June 8, 2026)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/maximus-health-inc-dba-maximus-730095-06082026" },
    { title: "Innerbody: Maximus Tribe review (January 2026)", url: "https://www.innerbody.com/maximus-tribe-reviews" },
    { title: "Men’s Health Watchdog: Maximus cost (December 2026)", url: "https://menshealthwatchdog.com/guides/maximus-cost" },
    { title: "Hairloss Compare: is Maximus legit? (December 2026)", url: "https://hairlosscompare.com/providers/maximus/legit" },
    { title: "TRT Compare: is Maximus legit? (December 2026)", url: "https://trtcompare.co/providers/maximus/legit" },
    { title: "Lindy Health: Maximus review (October 2026)", url: "https://lindyhealth.com/clinics/maximus/" },
    { title: "Alpha Health Finder: Maximus ED review (June 2026)", url: "https://alphahealthfinder.com/online-providers/ed-treatment/maximus" },
    { title: "Rugiet blog: Maximus review (a competitor’s view, 2026)", url: "https://www.rugiet.com/blog/maximus-review-testosterone-ed-what-to-know-before-buying" },
    { title: "Price Tracker GLP-1: FDA warning letter to Maximus Health (status as of December 17, 2026)", url: "https://pricetrackerglp1.com/safety/warning-letters/maximus-health-inc-dba-maximus-730095" },
    { title: "Trustpilot: Maximus reviews", url: "https://www.trustpilot.com/review/maximustribe.com" },
  ],
};
