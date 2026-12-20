// Rocket Rx review. Facts checked 2026-12-20 on Rocket Rx's own pages, terms and help centre, Trustpilot and published reviews.
export default {
  provider: "rocket-rx",
  published: "2026-12-20",
  updated: "2026-12-20",
  title: "Rocket Rx Review: ED Prices, Pros and Cons | Rise Not Fall",
  h1: "Rocket Rx review: are its cheap ED pills worth it?",
  description:
    "Rocket Rx sells generic sildenafil and tadalafil from $1.25–$2.50 a tablet, plus compounded mints. What it costs, how it works and the catches.",
  lead: "Rocket Rx is a Florida-based online service for ED and hair loss. It’s best known for low per-pill prices on generic sildenafil and tadalafil, and it also sells compounded two-in-one mints. Here’s what you get, what it really costs and what the fine print says.",
  verdict: {
    text: "Rocket Rx is worth a look if you want FDA-approved generic sildenafil or tadalafil at a low listed price per tablet, with a free consultation. But it only shows starting prices until you order, its FAQ says all its medicines are FDA-approved when its compounded mints are not, its pages disagree on which states it serves, and there are no follow-ups. If you want ongoing care, Hims or Ro fit better; for cheap generics without a subscription, compare TelyRx.",
    goodFor: [
      "You want FDA-approved generic sildenafil or tadalafil at a low price per tablet",
      "You want a free online consultation with no visit fee",
      "You’re curious about a compounded sildenafil + tadalafil mint and understand it isn’t FDA-approved",
    ],
    skipIf: [
      "You want to see the exact price for your strength and pack size before you start",
      "You want follow-ups or messaging with a provider as part of the service",
      "You want a cash refund if you change your mind after ordering",
    ],
  },
  // Extra rows for the facts table (products, prices, formats and FDA status come from providers.json).
  facts: [
    ["Company", "Rocket RX Inc., doing business as RocketRX, Delray Beach, Florida. Medical services come from RocketRX Medical Group, P.A., its terms say."],
    ["Online visit", "A free online consultation that Rocket Rx says takes about 2 minutes, reviewed by a US-licensed clinician. No appointment; Rocket Rx doesn’t mention a video call."],
    ["Pharmacy", "ZipHealth Inc., a Florida-registered pharmacy (license PH31739), per Rocket Rx’s regulations page"],
    ["Where it’s available", "Rocket Rx’s FAQ lists 44 states plus DC and Puerto Rico; its help centre lists fewer (see below)"],
    ["Billing", "One-off orders or a subscription. Cancel a subscription in your dashboard at least 48 hours before the next shipment."],
    ["Shipping", "$4.95 USPS First Class (1–5 business days), or FedEx Express (1–2 business days) priced by location"],
    ["Refunds", "Orders can be cancelled only before they’re prescribed, for account credit, not a refund to your card"],
    ["Insurance", "Not used; the consultation is free"],
    ["Contact", "care@rocketrx.com, or the help centre at support.rocketrx.com"],
  ],
  alternatives: ["hims", "telyrx", "ro"],
  sections: (p, h) => {
    const hSil = h.provider("hims").products.find((x) => x.id === "hims-sil");
    const hims = h.provider("hims");
    const tely = h.provider("telyrx");
    return `
<h2>What Rocket Rx is</h2>
<p>Rocket Rx is a US online prescription service run by Rocket RX Inc., which trades as RocketRX and lists its address in Delray Beach, Florida. It treats two things: erectile dysfunction and hair loss. Its terms say RocketRX Medical Group, P.A. provides the medical care, and its regulations page names its partner pharmacy, ZipHealth Inc., in Florida.</p>
<p>The pitch: a free, short online consultation, low prices per pill, and plain packaging that Rocket Rx says can arrive in as little as 48 hours.</p>
<p>For ED, Rocket Rx lists seven products: three FDA-approved generic tablets and four compounded mints that combine sildenafil and tadalafil.</p>
<ul class="product-list">
${h.products}
</ul>

<h2>The generic tablets: FDA-approved</h2>
<ul>
<li><strong>Sildenafil</strong> is the active ingredient in Viagra. Rocket Rx says it starts working in 30–60 minutes and lasts up to 6 hours. It lists it from $1.50 a tablet.</li>
<li><strong>Tadalafil</strong> is the active ingredient in Cialis. Taken as needed, Rocket Rx says its effects can last up to 36 hours; it lists it from $2.50 a tablet.</li>
<li><strong>Tadalafil daily</strong> is a low dose taken every day, so you don’t have to plan around sex. Rocket Rx lists it from $1.25 a tablet.</li>
</ul>
<p>Rocket Rx’s pages don’t list strengths. A Hims blog post (Hims is a rival) says sildenafil comes in 25, 50 and 100 mg, daily tadalafil in 2.5 and 5 mg, and as-needed tadalafil in 10 and 20 mg. Rocket Rx doesn’t name the manufacturers of its generics, which GLP-1 Genius, another review site, says it couldn’t verify.</p>

<h2>The compounded mints: not FDA-approved</h2>
<p>Rocket Rx’s four mints each combine sildenafil, which tends to start sooner, with tadalafil, which lasts longer. All four are <strong>compounded</strong>: a pharmacy makes them, and Rocket Rx’s own footnote says they “are not FDA-approved and do not undergo FDA safety, effectiveness, or manufacturing review.”</p>
<ul>
<li><strong>Rocket Launch</strong> is a chewable mint taken as needed, from $4.00. Rocket Rx calls it a high-dose option.</li>
<li><strong>Rocket Rise</strong> is a chewable mint taken as needed, also from $4.00.</li>
<li><strong>Rocket Ready</strong> is a chewable mint taken once a day, from $2.19 a mint on Rocket Rx’s pages; the Hims blog post and ED Treatment Spot (October 2026) list it at $2.18.</li>
<li><strong>Rocket Melts</strong> dissolve under the tongue in 2–3 minutes, no water needed. Rocket Rx’s page says each contains 55 mg sildenafil and 11 mg tadalafil, and lists them from $9.99 a mint. ${p.fastOnset}</li>
</ul>
<p>Rocket Rx doesn’t publish the amounts in Launch, Rise or Ready on its product pages. The Hims blog post reports 90 mg sildenafil and 5 mg tadalafil in Launch, and 20 mg of each in Rise. Your clinician sets the strength.</p>
<p>None of these can be taken with nitrates, and they can interact with some blood pressure medicines. A clinician decides what’s suitable.</p>

<h2>How much does Rocket Rx cost?</h2>
<p>Rocket Rx prices per tablet or mint, not per month. On December 20, 2026, its ED page listed daily tadalafil from $1.25 a tablet, sildenafil from $1.50, as-needed tadalafil from $2.50, Rocket Launch from $4.00 and Rocket Melts from $9.99. New customers get 25% off the first order with a code Rocket Rx advertises.</p>
<p>These are starting prices. The Hims blog post says they apply to the lowest dose in the largest pack; Rocket Rx shows the price for your strength and pack size only during the order.</p>
<p>For a month of daily tadalafil, GLP-1 Genius works out 30 tablets at $1.25 as <strong>$37.50</strong> before shipping (December 10, 2026). Shipping is $4.95 by USPS First Class, or more for FedEx Express. The consultation is free, and Rocket Rx doesn’t take insurance.</p>
<p>How that compares: Hims lists generic sildenafil at ${h.range(hSil.perDose)} a dose and plans ${h.range(hims.monthly).replace("From", "from")} a month, and TelyRx charges ${h.range(tely.monthly).replace("From", "from")} for a month of daily tadalafil, plus a provider fee and shipping. Check <a href="/cost/sildenafil">what sildenafil costs</a> and <a href="/cost/tadalafil">what tadalafil costs</a> at pharmacies, or use the <a href="/cost">cost calculator</a>.</p>

<h2>How the online visit works</h2>
<ol>
<li>You answer a confidential online consultation, which Rocket Rx says takes about 2 minutes.</li>
<li>Rocket Rx says its US medical team reviews your answers and decides whether you’re eligible and which medicine suits you. The prescription is free if you’re approved.</li>
<li>Rocket Rx’s partner pharmacy ships the medicine in plain, unbranded packaging with tracking.</li>
</ol>
<p>Rocket Rx doesn’t describe follow-ups or messaging with a provider; its FAQ tells you to contact your own doctor about strong side effects. If a medicine isn’t working, a service with ongoing care, or your own doctor, may serve you better.</p>

<h2>Cancellation, refunds and the fine print</h2>
<p>Rocket Rx’s terms of use, last revised December 18, 2023, say:</p>
<ul>
<li><strong>Subscriptions</strong> keep renewing as paid orders unless you cancel in your dashboard at least 48 hours before the next shipment. Rocket Rx’s ED page says you “can change or cancel anytime”.</li>
<li><strong>Orders</strong> can be cancelled only before they’re “Prescribed”.</li>
<li><strong>Refunds:</strong> cancelling before prescribing gets you account credit, usable only on Rocket Rx and not redeemable for cash, rather than money back on your card.</li>
</ul>
<p>Its help centre also caps orders, for example at 68 generic tablets every 68 days.</p>
<p>Rocket Rx’s pages disagree with each other in places:</p>
<ul>
<li><strong>FDA approval.</strong> Its FAQ says “all of our medications are approved by the FDA”. Its own ED page and help centre say compounded medicines are not FDA-approved. The generic tablets are FDA-approved; the mints are not.</li>
<li><strong>States.</strong> Its FAQ lists 44 states plus DC and Puerto Rico. Its help centre lists 31 states (plus DC and Puerto Rico) for generic tablets and 39 for compounded mints. Check your state first.</li>
<li><strong>Company details.</strong> A help-centre article gives a Delaware address and a February 2025 expiry for the pharmacy license; the regulations page gives Florida and February 2029.</li>
</ul>

<h2>Is Rocket Rx legit?</h2>
<p>It passes our checks:</p>
<ul>
<li>A US-licensed clinician reviews your consultation before anything is prescribed. Rocket Rx’s regulations page names a US registered prescriber, a dispensing pharmacist and a pharmacist in charge, each with a Florida license number linked to Florida’s license lookup.</li>
<li>The page names the pharmacy, ZipHealth Inc., registered with the Florida Department of Health (license PH31739, expiring February 28, 2029). It also lists Rocket RX Inc. as the operator of ziphealth.co, at the same Delray Beach address.</li>
<li>The page shows a LegitScript Certified seal with a link to verify it. LegitScript certifies online pharmacies and telehealth services. We couldn’t check LegitScript’s database directly, so use the seal’s link yourself.</li>
<li>A search of FDA warning letters on December 20, 2026 found none naming Rocket Rx, Rocket RX Inc. or ZipHealth.</li>
<li>Rocket Rx’s Trustpilot page showed 4.1 out of 5 from 1,630 reviews on December 20, 2026, with 11% one-star. Trustpilot labels it a claimed profile with a paid subscription, and many reviews are marked as invited by the company. Recent complaints mention unexpected recurring orders, double billing, orders stuck in review and delivery problems.</li>
<li>The Hims blog post says Rocket Rx isn’t BBB accredited.</li>
</ul>
<p>Rocket Rx is a real, licensed service with low listed prices for FDA-approved generics. The trade-offs: full prices only at checkout, no ongoing care, credit instead of refunds, and pages that contradict each other.</p>`;
  },
  faq: [
    ["Is Rocket Rx legit?", "It appears so. A US-licensed clinician reviews each consultation, Rocket Rx names its Florida pharmacy and license numbers, and it shows a LegitScript seal. A search on December 20, 2026 found no FDA warning letter about it."],
    ["Are Rocket Rx’s ED medicines FDA-approved?", "Its generic tablets are. Its mints are compounded and not FDA-approved, as its own ED page says, although its FAQ says all its medicines are FDA-approved."],
    ["How much does Rocket Rx cost?", "Rocket Rx lists daily tadalafil from $1.25 a tablet, sildenafil from $1.50 and as-needed tadalafil from $2.50, with compounded mints from $2.19 to $9.99. Those are starting prices for the lowest dose and largest pack; shipping is $4.95 or more an order."],
    ["What’s in Rocket Melts?", "Rocket Rx says each contains 55 mg sildenafil and 11 mg tadalafil and dissolves under the tongue. It’s compounded and not FDA-approved."],
    ["Can I cancel Rocket Rx and get a refund?", "You can cancel a subscription in your dashboard at least 48 hours before the next shipment. An order can be cancelled only before it’s prescribed, and you get account credit rather than a refund to your card."],
  ],
  sources: [
    { title: "Rocket Rx: erectile dysfunction treatment", url: "https://www.rocketrx.com/clinics/erectile-dysfunction" },
    { title: "Rocket Rx: Rocket Melts", url: "https://www.rocketrx.com/clinics/compounded-ed/rocket-melts" },
    { title: "Rocket Rx: Rocket Ready", url: "https://www.rocketrx.com/clinics/compounded-ed/rocket-ready" },
    { title: "Rocket Rx: how it works", url: "https://www.rocketrx.com/how-it-works" },
    { title: "Rocket Rx: FAQ", url: "https://www.rocketrx.com/faq" },
    { title: "Rocket Rx: regulations (company, pharmacy and licenses)", url: "https://www.rocketrx.com/about-us" },
    { title: "Rocket Rx: terms of use (last revised December 18, 2023)", url: "https://www.rocketrx.com/terms" },
    { title: "Rocket Rx help centre: what treatments do you offer?", url: "https://support.rocketrx.com/en/articles/685603-what-treatments-do-you-offer" },
    { title: "Rocket Rx help centre: states we ship to", url: "https://support.rocketrx.com/en/articles/684361-states-we-ship-to" },
    { title: "Rocket Rx help centre: reorders, eligibility and order limits", url: "https://support.rocketrx.com/en/articles/717391-ordering-your-medication-reorders-eligibility-and-order-limits" },
    { title: "Rocket Rx help centre: how can I be sure RocketRX is legal?", url: "https://support.rocketrx.com/en/articles/684243-how-can-i-be-100-sure-rocketrx-is-legal" },
    { title: "GLP-1 Genius: Rocket Rx vs Hims vs Vigo MD (December 10, 2026)", url: "https://glp1genius.com/rocket-rx-vs-hims-vs-vigo-md/" },
    { title: "ED Treatment Spot: Rocket Rx Rocket Rise review (updated October 2026)", url: "https://www.edtreatmentspot.com/rocketrx-rocket-rise-review" },
    { title: "Hims blog: Rocket Rx reviews (a rival’s post)", url: "https://www.hims.com/blog/rocket-rx-reviews" },
    { title: "Trustpilot: Rocket Rx reviews", url: "https://www.trustpilot.com/review/rocketrx.com" },
    { title: "FDA: compounding and the FDA, questions and answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
  ],
};
