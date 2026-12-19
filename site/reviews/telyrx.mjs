// TelyRx review. Facts checked 2026-12-19 on TelyRx's own pages, Temi's comparison, Trustpilot, the BBB and published reviews.
export default {
  provider: "telyrx",
  published: "2026-12-19",
  updated: "2026-12-19",
  title: "TelyRx ED Review: Prices, Fees, Pros, Cons | Rise Not Fall",
  h1: "TelyRx review: is TelyRx a good way to buy ED pills?",
  description:
    "TelyRx sells generic sildenafil, tadalafil and vardenafil per order, with a $22 provider fee and no subscription. What it costs, how it works and the catches.",
  lead: "TelyRx is an online pharmacy, not an ED brand. It sells hundreds of everyday prescriptions, including generic sildenafil, tadalafil and vardenafil, with a quick online review by a licensed provider. Here’s what you pay, how it works and what the fine print says.",
  verdict: {
    text: "TelyRx is a reasonable choice if you just want FDA-approved generic ED tablets at a low medication price, without a subscription. But it’s a pharmacy rather than an ED clinic: there are no follow-ups, the $22 provider fee and shipping add up on small orders, and it doesn’t show the strength or tablet count for sildenafil or vardenafil before checkout. If you want ongoing care or a brand name, Hims or Ro fit better.",
    goodFor: [
      "You want FDA-approved generic sildenafil, tadalafil or vardenafil, not a compounded mix",
      "You’d rather pay per order than sign up for a subscription",
      "You already have a prescription you can transfer, which skips the $22 provider fee",
    ],
    skipIf: [
      "You want to message a provider or have follow-ups as part of the price",
      "You want to see the exact dose and tablet count before you pay",
      "You live in North Carolina, which TelyRx says it doesn’t serve",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "TelyRx Inc. (TelyRX, LLC), Clearwater, Florida; its parent, TelyRx Holdings, is listed on the Toronto Stock Exchange"],
    ["Online visit", "A short online health attestation, reviewed by an independent provider licensed in your state. TelyRx says most reviews finish within hours and no appointment is needed."],
    ["Pharmacy", "TelyRx’s own licensed pharmacies, in Clearwater, Florida and the Dallas area of Texas"],
    ["Where it’s available", "TelyRx says all US states and Puerto Rico except North Carolina; some of its pages say 49 states"],
    ["Billing", "Per order, no subscription. A hold is placed on your card until a prescription is issued. $22 provider fee per new-prescription order; optional auto-refill."],
    ["Shipping", "$13.99 ground (3–5 business days) up to $36.99 next business day"],
    ["Refunds", "No medication charge if the provider declines. Otherwise no returns or refunds once a provider has your request."],
    ["Insurance", "Not used; TelyRx is cash-pay only"],
    ["Contact", "1-800-878-1660 or hello@telyrx.com"],
  ],
  alternatives: ["hims", "ro"],
  sections: (p, h) => {
    const hSil = h.provider("hims").products.find((x) => x.id === "hims-sil");
    const rSil = h.provider("ro").products.find((x) => x.id === "ro-sil");
    return `
<h2>What TelyRx is</h2>
<p>TelyRx is a US online pharmacy based in Clearwater, Florida. The Better Business Bureau lists the business, TelyRX, LLC, as started in October 2022, and its parent company, TelyRx Holdings, trades on the Toronto Stock Exchange. In November 2026 its chief executive stepped down, and co-founder Benjamin Atkins became interim CEO, the company announced.</p>
<p>Unlike Hims, Ro or BlueChew, TelyRx isn’t built around ED. It says it stocks more than 500 common medications for over 60 conditions, all non-controlled, from cholesterol pills to hair-loss tablets, and that it has filled more than a million prescriptions. ED is one category among many. You choose the medicine, an independent provider reviews your request online, and TelyRx’s own pharmacies fill it.</p>
<p>For ED, TelyRx lists three medicines:</p>
<ul class="product-list">
${h.products}
</ul>
<p>Its ED page also lists a lidocaine and prilocaine cream (a generic for the numbing cream EMLA) from $44.99, but doesn’t say what it’s offered for there.</p>

<h2>The ED medicines: all FDA-approved generics</h2>
<p>TelyRx says its pharmacies dispense only FDA-approved medicines, with “no compounds, no overseas products”. That sets it apart from services whose headline product is a compounded mix, such as Ro Sparks or BlueChew MAX. Its own blog says it doesn’t sell brand-name Viagra or Cialis, only the generics.</p>
<ul>
<li><strong>Sildenafil</strong> is the active ingredient in Viagra. TelyRx’s product page doesn’t list strengths; its explainer says sildenafil for ED is usually prescribed as 25, 50 or 100 mg tablets, taken as needed.</li>
<li><strong>Tadalafil</strong> is the active ingredient in Cialis. It lasts longer than sildenafil and can be taken as needed or as a low daily dose. TelyRx’s page covers both uses.</li>
<li><strong>Vardenafil</strong> is the active ingredient in Levitra. TelyRx’s page calls it a generic for both Levitra (a tablet you swallow) and Staxyn (a tablet that melts in the mouth), but doesn’t say which form you get, so we list it as a tablet. The page gives the usual dose as 10–20 mg about an hour before sex, and no more than 20 mg in 24 hours.</li>
</ul>
<p>All three are well-studied medicines. A provider decides whether one is suitable and at what dose. None of them can be taken with nitrates, and they can interact with some blood pressure medicines.</p>

<h2>How much does TelyRx cost?</h2>
<p>TelyRx charges per order, not per month. Its ED page, read on December 19, 2026, lists:</p>
<ul>
<li><strong>Sildenafil:</strong> from $27.99</li>
<li><strong>Tadalafil:</strong> from $33.99</li>
<li><strong>Vardenafil:</strong> from $69.99</li>
</ul>
<p>Those are medication prices only, and the product pages don’t show what each buys. Temi, a rival service that read TelyRx’s prices on December 9, 2026, reports that $33.99 gets 30 tadalafil 5 mg tablets, a month of daily use. A research page on MedicalFoundationOfNC.org (October 2026) says Google Shopping listings showed 90 tablets for both the $27.99 sildenafil (50 or 100 mg) and the $33.99 tadalafil (5 mg). The two sources disagree on the tadalafil count, and we couldn’t confirm either on TelyRx’s own pages, so check the quantity at checkout.</p>
<p>On top of the medicine:</p>
<ul>
<li><strong>Provider fee:</strong> $22 per order that needs a new prescription, however many medicines it includes. If you transfer an existing prescription, there’s no fee. TelyRx’s product pages say auto-refill saves the $22 on future refills, and Temi reports that qualifying refills skip the review and the fee.</li>
<li><strong>Shipping:</strong> $13.99 ground (3–5 business days), $21.99 for two business days, $24.99 for two-day delivery to Alaska or Hawaii, or $36.99 next business day, TelyRx’s shipping page says.</li>
<li><strong>Insurance:</strong> not used. TelyRx is cash-pay only.</li>
</ul>
<p>By our arithmetic, a first order of 30 tadalafil 5 mg tablets with the fee and ground shipping comes to $69.98, and a refill without the fee to $47.98. That’s competitive with Hims, which lists daily tadalafil from $40 a month. For as-needed sildenafil, Hims and Ro list ${h.range(hSil.perDose)} and ${h.range(rSil.perDose)} a dose; TelyRx may well cost less per tablet if the third-party quantities are right, but it doesn’t publish a per-dose price to check against. Compare with <a href="/cost/sildenafil">what sildenafil costs</a> and <a href="/cost/tadalafil">what tadalafil costs</a> at pharmacies, or use the <a href="/cost">cost calculator</a>.</p>

<h2>How the online review works</h2>
<ol>
<li>You pick the medicine (Temi says you also pick the dose and quantity) and fill in a short health attestation. Temi reports that you sign it “under oath and penalty of perjury”.</li>
<li>An independent provider licensed in your state reviews it online. TelyRx says its providers are US-licensed with active malpractice cover, and that most reviews finish within hours. There’s no appointment; TelyRx doesn’t say whether a provider ever calls.</li>
<li>Until a prescription is issued, TelyRx only places a hold on your card.</li>
<li>If approved, TelyRx says orders placed by 2 PM Eastern ship the same day, in plain packaging with tracking. Transferred prescriptions ship within 2–4 days.</li>
</ol>
<p>This is a lighter process than at ED-focused services. Hims and Ro build in follow-ups and messaging with a provider; TelyRx describes a one-off review per order and doesn’t mention follow-ups. If you’re new to ED treatment, or a medicine isn’t working, a service with ongoing care, or your own doctor, may serve you better.</p>

<h2>Refunds, auto-refill and the fine print</h2>
<ul>
<li><strong>If you’re not approved:</strong> TelyRx says the cost of the medication is refunded automatically, and its shipping page says you won’t be charged for the medicine. Neither page says whether the $22 provider fee comes back.</li>
<li><strong>Once a provider has your request:</strong> TelyRx’s shipping page says it can’t accept returns or issue refunds, and “All medication purchases are final.”</li>
<li><strong>If a generic isn’t available:</strong> TelyRx says it cancels the order and refunds you.</li>
<li><strong>Lost packages:</strong> report a package marked delivered but missing within 7 days of delivery.</li>
<li><strong>Auto-refill:</strong> optional. Several Trustpilot reviews describe auto-refill orders customers didn’t expect, and TelyRx’s replies say it paused or refunded them. If you don’t want repeat orders, check that auto-refill is off.</li>
</ul>
<p>TelyRx’s pages also disagree on where it operates. Its how-it-works page says all US states and Puerto Rico except North Carolina; its ED page and a November 2026 company announcement say 49 states, and the MedicalFoundationOfNC.org page says 48. Check your state before you order.</p>

<h2>Is TelyRx legit?</h2>
<p>It passes our checks, with a few things we couldn’t confirm ourselves:</p>
<ul>
<li>An independent provider licensed in your state reviews each new prescription before anything is dispensed. TelyRx says there are “no instant approvals”.</li>
<li>TelyRx runs its own licensed pharmacies, in Clearwater, Florida and the Dallas area of Texas (Temi names Irving). It doesn’t list its license numbers on the pages we read.</li>
<li>Its home page shows a LegitScript certification seal linked to LegitScript, the company that certifies online pharmacies. GLP Compare, writing in November 2026, said it found no LegitScript link on the home page, and we couldn’t check LegitScript’s database directly, so check the seal yourself.</li>
<li>Our search today found no FDA warning letter about TelyRx, and GLP Compare found none as of November 15, 2026.</li>
<li>TelyRx’s Trustpilot page showed 4.7 out of 5 from 4,752 reviews on December 19, 2026; Trustpilot labels it a claimed profile with a paid Trustpilot subscription. The BBB rates TelyRX, LLC B- (not accredited), citing 13 complaints in three years and slow responses to some of them, as of December 19, 2026.</li>
</ul>
<p>TelyRx is a real, licensed pharmacy selling FDA-approved generics. The trade-offs are less transparency about doses and quantities than the big ED brands, no ongoing care, and fees that matter most on small orders.</p>`;
  },
  faq: [
    ["Is TelyRx legit?", "It appears so. An independent provider licensed in your state reviews each new prescription, TelyRx runs its own licensed pharmacies in Florida and Texas, and it shows a LegitScript seal. No FDA warning letter about TelyRx turned up in our search. The BBB rates it B-, and its Trustpilot page showed 4.7 out of 5 from 4,752 reviews on December 19, 2026."],
    ["How much is sildenafil at TelyRx?", "TelyRx lists sildenafil from $27.99 an order, but doesn’t show the strength or tablet count on its product page. A new prescription adds a $22 provider fee, and shipping costs $13.99 or more."],
    ["Does TelyRx sell compounded ED medicine?", "No. TelyRx says its pharmacies dispense only FDA-approved medicines, with no compounded or overseas products. Its ED medicines are generic sildenafil, tadalafil and vardenafil."],
    ["Do I need a doctor’s appointment to use TelyRx?", "No. You fill in a short online health attestation and an independent provider licensed in your state reviews it, usually within hours, TelyRx says. If you already have a prescription, you can transfer it and skip the $22 fee."],
    ["Is TelyRx a subscription?", "No. You pay per order. Auto-refill is optional and saves the $22 provider fee on refills, but some customers say they didn’t expect their refill orders, so check your settings."],
    ["Can I return a TelyRx order?", "No. TelyRx says it can’t accept returns or issue refunds once a provider has your request. If the provider doesn’t approve it, you aren’t charged for the medicine."],
  ],
  sources: [
    { title: "TelyRx: erectile dysfunction treatment", url: "https://telyrx.com/health/erectile-dysfunction" },
    { title: "TelyRx: sildenafil", url: "https://telyrx.com/medications/sildenafil" },
    { title: "TelyRx: tadalafil", url: "https://telyrx.com/medications/tadalafil-2" },
    { title: "TelyRx: vardenafil", url: "https://telyrx.com/medications/vardenafil" },
    { title: "TelyRx: how it works", url: "https://telyrx.com/about-us/how-it-works" },
    { title: "TelyRx: what makes TelyRx legit", url: "https://telyrx.com/about-us/what-makes-telyrx-legit" },
    { title: "TelyRx: shipping and returns", url: "https://telyrx.com/about-us/shipping-returns" },
    { title: "TelyRx: best online ED treatment (TelyRx blog, updated October 2026)", url: "https://telyrx.com/blog/erectile-dysfunction/best-online-ed-treatment/" },
    { title: "Temi: TelyRx reviews and cost (TelyRx prices read December 9, 2026)", url: "https://usetemi.com/compare/temi-vs-telyrx" },
    { title: "MedicalFoundationOfNC.org: TelyRx sildenafil price and safety (October 2026)", url: "https://medicalfoundationofnc.org/telyrx-reviews-sildenafil-price-safety-legit/" },
    { title: "GLP Compare: is TelyRx legit? (updated December 2026)", url: "https://glpcompare.co/is-telyrx-legit" },
    { title: "Trustpilot: TelyRx reviews", url: "https://www.trustpilot.com/review/telyrx.com" },
    { title: "BBB: TelyRX, LLC", url: "https://www.bbb.org/us/fl/clearwater/profile/online-pharmacy/telyrx-llc-0653-90449504" },
    { title: "TelyRx appoints co-founder Benjamin Atkins as interim CEO (November 12, 2026)", url: "https://www.tradingview.com/news/tmx_newsfile:4903ee312094b:0-telyrx-appoints-co-founder-benjamin-atkins-as-interim-chief-executive-officer-and-president/" },
  ],
};
