// Head-to-head page: /compare/hims-vs-braverx
// Format and rules for these files: site/vs/README.md
export default {
  slug: "hims-vs-braverx",
  providers: ["hims", "braverx"],
  updated: "2026-12-20",
  card: "FDA-approved generic tablets for a few dollars a dose vs compounded under-the-tongue blends at a premium: what the extra money buys.",
  title: "Hims vs BraveRx (2026 comparison) | Rise Not Fall",
  h1: "Hims vs BraveRx",
  description: "Hims vs BraveRx on price per dose, daily options, FDA status and support: generic tablets against compounded under-the-tongue blends. Checked December 2026.",
  lead: "Hims is built on FDA-approved generic tablets at low prices. BraveRx sells only compounded blends, most of which dissolve under your tongue, at several times the price. Here’s the short answer, then the detail.",
  short: [
    ["hims", "if you want FDA-approved generic sildenafil or tadalafil, the lower price, a cheap daily tablet, or help with lasting longer."],
    ["braverx", "if standard tablets haven’t suited you, you want a blend that dissolves under the tongue, and you accept a much higher price and thinner evidence."],
  ],
  verdicts: {
    hims: { tag: "Best for proven treatment at a lower price", tone: "blue", product: "hims-tad" },
    braverx: { tag: "Best for an under-the-tongue blend (premium price)", tone: "lime", product: "brave-surgemax" },
  },
  rows: [
    ["What they sell", { hims: "Generic sildenafil and tadalafil, branded Viagra and Cialis, compounded Hard Mints, lasting-longer options", braverx: "Surge Max, Surge Daily Core and Pro, Prime Max capsules; all compounded" }],
    ["Format", "formats"],
    ["FDA-approved generic?", "fda"],
    ["Price per dose (approx.)", "perDose"],
    ["Price per month (approx.)", "monthly"],
    ["Speed", { hims: "Sildenafil about 30–60 minutes; tadalafil 30–45 minutes, Hims says", braverx: "As little as 15 minutes for Surge Max, BraveRx says" }],
    ["Daily option", { hims: "Generic daily tadalafil (FDA-approved generic), from $40 a month", braverx: "Surge Daily (compounded tadalafil 6 mg plus apomorphine 3 mg), about $106–$179 a month" }],
    ["Lasting longer", { hims: "Yes, options including sertraline (off-label)", braverx: "No product for it" }],
    ["FDA warning letter", { hims: "Yes, September 2025, about compounded weight-loss drugs, not ED", braverx: "None found (December 2026)" }],
    ["Follow-up", { hims: "Message a provider at no extra cost, Hims says", braverx: "Provider reviews within 24 hours, then portal or email, BraveRx says" }],
  ],
  sections: (P, h) => `
<h2>The real difference: one well-studied drug or a compounded blend</h2>
<ul>
<li><strong>Hims</strong> is built around <strong>FDA-approved generic</strong> sildenafil and tadalafil, the active ingredients in Viagra and Cialis, made to the same FDA standards. Its Hard Mints are compounded, Hims says.</li>
<li><strong>BraveRx</strong> sells only <strong>compounded</strong> blends, its own site says, mostly mints that dissolve under the tongue.</li>
</ul>
<p>The FDA doesn’t review compounded drugs for safety, effectiveness or quality before they’re sold. Hims got an FDA warning letter in September 2025 about compounded weight-loss drugs, not its ED products. Neither we nor WeightLossRankings (December 2026) found one to BraveRx.</p>

<h2>What’s inside BraveRx’s blends</h2>
<p>BraveRx lists these doses:</p>
<ul>
<li><strong>Surge Max</strong> (as needed, under the tongue): 40 mg sildenafil, 15 mg tadalafil, 3 mg apomorphine.</li>
<li><strong>Surge Daily</strong> (under the tongue): 6 mg tadalafil and 3 mg apomorphine; Pro adds icariin, a plant extract.</li>
<li><strong>Prime Max</strong> (a capsule): 10 mg tadalafil and 10 mg vardenafil, a sildenafil-like drug; Pro adds apomorphine and L-citrulline.</li>
</ul>
<p>These drugs aren’t approved for use together, and we found no published trial of any blend. Apomorphine’s approved US use is Parkinson’s disease, not ED. With Hims you usually take one drug, so it’s easier to tell what’s working and what’s causing a side effect.</p>

<h2>Price: how big is the gap?</h2>
<p>These ranges are approximate: Hims’ prices depend on dose and plan, and WeightLossRankings notes inconsistencies in BraveRx’s.</p>
${h.priceBars(P)}
<ul>
<li><strong>Hims</strong> lists generic sildenafil from $4 a use (about $4–$10 a dose) and daily generic tadalafil from $40 a month.</li>
<li><strong>BraveRx</strong> lists Surge Max from $119 a month for 6 tablets, or $238 for 3 months; WeightLossRankings puts a dose at roughly $13–$20.</li>
</ul>
<p>So six as-needed doses cost about $24–$60 as Hims generic sildenafil and about $119 as Surge Max billed monthly. Both are subscriptions, so note the renewal date.</p>

<h2>Daily treatment: generic tadalafil vs Surge Daily</h2>
<ul>
<li><strong>Hims</strong> daily tadalafil is an FDA-approved generic from $40 a month. The FDA label gives 2.5–5 mg once a day for ED.</li>
<li><strong>Surge Daily</strong> is from $159 a month, or $318 for 3 months, BraveRx says. Its 6 mg of tadalafil is a little above the label’s daily range, and daily apomorphine has even less evidence than occasional use.</li>
</ul>
<p>Stacking drugs that relax blood vessels can lower blood pressure, which is one reason a clinician sets the dose.</p>

<h2>Speed, and Hard Mints vs Surge Max</h2>
<p>BraveRx says Surge Max works in as little as 15 minutes and lasts up to 36 hours; we found no independent trial behind the speed claim. Hims says sildenafil takes 30–60 minutes and as-needed tadalafil 30–45. The 36-hour window in both comes from tadalafil, per its FDA label.</p>
<p>Hims’ Hard Mints also combine sildenafil and tadalafil, as a compounded chewable. Hims’ pages list them both from $1.63 and from $6 a use, so the lowest price is unconfirmed. Surge Max adds apomorphine, not stronger evidence.</p>

<h2>Lasting longer, support and cancelling</h2>
<ul>
<li><strong>Lasting longer:</strong> Hims offers options including sertraline, used off-label. BraveRx has none.</li>
<li><strong>Follow-up:</strong> Hims says you can message a provider at no extra cost. BraveRx says a provider reviews your answers within 24 hours and follows up by portal or email.</li>
<li><strong>Support:</strong> BraveRx’s FAQ lists 9am–7pm Eastern daily; WeightLossRankings says weekdays, 9am–6pm. BraveRx doesn’t serve North Dakota.</li>
<li><strong>Cancelling:</strong> BraveRx asks for 72 hours’ notice, and refunds may not be possible once an order is processed, WeightLossRankings says.</li>
</ul>
<p>Both start with a short online consultation. A licensed clinician checks your health and other medicines before prescribing, and neither service’s ED products can be combined with nitrates.</p>`,
  picks: [
    ["hims", "Pick Hims", "You want the standard, well-studied option (FDA-approved generic sildenafil or tadalafil), the lowest price per dose, a cheap daily tablet, or help with lasting longer.", "hims-tad"],
    ["braverx", "Pick BraveRx", "Standard tablets haven’t suited you, you want a blend that dissolves under the tongue, and you accept premium prices for compounded medicines with thin evidence behind the extras.", "brave-surgemax"],
  ],
  faq: [
    ["Is BraveRx better than Hims?", "Not for most men. Hims suits men who want FDA-approved generics at a lower price; BraveRx, men who want a compounded under-the-tongue blend and accept the higher cost and thinner evidence."],
    ["Is BraveRx FDA-approved?", "No. BraveRx says its treatments are compounded. Sildenafil, tadalafil and vardenafil are FDA-approved on their own; apomorphine is approved for Parkinson’s disease, not ED."],
    ["Which is cheaper, Hims or BraveRx?", "Hims, by a wide margin: generic sildenafil from about $4 a dose and daily tadalafil from $40 a month, against roughly $13–$20 for a Surge Max dose and $106–$179 a month for Surge Daily."],
    ["Does BraveRx Surge Max really work in 15 minutes?", "That’s BraveRx’s claim. We found no independent trial of Surge Max, and BraveRx suggests taking it 15–30 minutes before sex."],
    ["Does BraveRx treat premature ejaculation like Hims?", "No. Hims offers options including sertraline, used off-label; BraveRx sells only ED blends."],
  ],
  sources: [
    { title: "Hims: sildenafil", url: "https://www.hims.com/erectile-dysfunction/sildenafil" },
    { title: "Hims: generic Viagra plan prices", url: "https://www.hims.com/shop/ed-sildenafil-1mo" },
    { title: "Hims: tadalafil", url: "https://www.hims.com/erectile-dysfunction/tadalafil" },
    { title: "Hims: Cialis and tadalafil prices (updated Aug 2025)", url: "https://www.hims.com/blog/cialis-price" },
    { title: "Hims: Hard Mints", url: "https://www.hims.com/erectile-dysfunction/chewable-ed-meds" },
    { title: "Hims: sertraline for PE", url: "https://hims.com/premature-ejaculation/sertraline-for-pe" },
    { title: "FDA warning letter to Hims (Sep 2025, compounded semaglutide)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/hims-hers-health-inc-dba-hims-716567-09092025" },
    { title: "BraveRx: compare treatments", url: "https://get.braverx.com/products" },
    { title: "BraveRx: Surge Max", url: "https://braverx.com/shop/surge-max" },
    { title: "BraveRx: FAQs", url: "https://braverx.com/pages/faqs" },
    { title: "WeightLossRankings: BraveRx review (checked Dec 2026)", url: "https://www.weightlossrankings.org/reviews/braverx" },
    { title: "Consumer Health Digest: BraveRx Surge Max review (Nov 2026)", url: "https://www.consumerhealthdigest.com/?p=886502" },
    { title: "FDA: warning letters database", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/compliance-actions-and-activities/warning-letters" },
    { title: "FDA: Compounding and the FDA, questions and answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    { title: "FDA label: Cialis (tadalafil), on DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6a6aa912-9a5d-4614-a2ce-53afb212aa12" },
    { title: "MedlinePlus: vardenafil", url: "https://medlineplus.gov/druginfo/meds/a603035.html" },
    { title: "MedlinePlus: apomorphine injection", url: "https://medlineplus.gov/druginfo/meds/a604020.html" },
  ],
};
