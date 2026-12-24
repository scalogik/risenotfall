// Head-to-head page: /compare/hims-vs-medvi-quad
// Format and rules for these files: site/vs/README.md
export default {
  slug: "hims-vs-medvi-quad",
  providers: ["hims", "medvi-quad"],
  updated: "2026-12-24",
  card: "FDA-approved generic tablets from a few dollars a dose vs one compounded four-ingredient liquid: evidence, price, daily use and support.",
  title: "Hims vs MEDVi Quad (2026 comparison) | Rise Not Fall",
  h1: "Hims vs MEDVi Quad",
  description: "Hims vs MEDVi Quad: FDA-approved generic tablets or a compounded four-ingredient liquid, compared on price per dose, risks and support. Checked December 2026.",
  lead: "Hims is built on FDA-approved generic sildenafil and tadalafil at a few dollars a dose. MEDVi sells one product, Quad: a compounded four-ingredient liquid at several times the price.",
  short: [
    ["hims", "if you want FDA-approved generic sildenafil or tadalafil, the lower price, a daily tablet, or help with lasting longer."],
    ["medvi-quad", "if you want an all-in-one liquid under the tongue, your clinician agrees a combination suits you, and you’ll confirm the formula and doses before paying."],
  ],
  verdicts: {
    hims: { tag: "Best for proven treatment at a lower price", tone: "blue", product: "hims-sil" },
    "medvi-quad": { tag: "Best for an all-in-one liquid", tone: "lime", product: "medvi-quad" },
  },
  rows: [
    ["What they sell", { hims: "Generic sildenafil and tadalafil, branded Viagra and Cialis, compounded Hard Mints, lasting-longer options", "medvi-quad": "Quad only; compounded" }],
    ["Format", "formats"],
    ["FDA-approved generic?", "fda"],
    ["Price per dose (approx.)", "perDose"],
    ["Price per month (approx.)", "monthly"],
    ["Single-drug option", { hims: "Yes: sildenafil or tadalafil on its own", "medvi-quad": "No; every dose combines several ingredients" }],
    ["Speed", { hims: "Sildenafil about 30–60 minutes, Hims says", "medvi-quad": "About 10–15 minutes, MEDVi says; no trial found" }],
    ["Daily option", { hims: "Generic daily tadalafil (FDA-approved generic), from $40 a month", "medvi-quad": "None that we found" }],
    ["Lasting longer", { hims: "Yes, options including sertraline (off-label)", "medvi-quad": "No product for it" }],
    ["FDA warning letter", { hims: "Yes, September 2025, about compounded weight-loss drugs, not ED", "medvi-quad": "Yes, February 2026, about weight-loss drug marketing, not Quad" }],
  ],
  sections: (P, h) => `
<h2>The real difference: an approved generic or a compounded blend</h2>
<ul>
<li><strong>Hims</strong> is built around <strong>FDA-approved generic</strong> sildenafil and tadalafil, the active ingredients in Viagra and Cialis, made to the same FDA standards. You take one drug at a dose printed on the label. Its Hard Mints are the exception: compounded and not FDA-approved, Hims says.</li>
<li><strong>MEDVi Quad</strong> is <strong>compounded and not FDA-approved</strong>: one liquid held under the tongue, with four ingredients in every dose. MEDVi doesn’t publish the amounts; Explore Treatments says each clinician sets them.</li>
</ul>
<p>The FDA doesn’t review compounded medicines for safety, effectiveness or quality before they’re sold. Quad against other blends: <a href="/compare/rugiet-vs-medvi-quad">Rugiet vs MEDVi Quad</a>.</p>

<h2>What’s in Quad now</h2>
<p>Quad’s formula changed more than once in 2026: vardenafil and apomorphine in February (Top10), PT-141 and L-citrulline in July (AccessNewswire), then apomorphine back in place of PT-141 in September, MEDVi says. Explore Treatments (October 2026) lists apomorphine, sildenafil, tadalafil and L-citrulline. We couldn’t confirm the current formula on MEDVi’s own pages, so check your label.</p>
<p>Apomorphine is approved in the US only for Parkinson’s disease; PT-141 (bremelanotide) only as an injection for low desire in premenopausal women. L-citrulline is a supplement. All have far less evidence for ED than sildenafil or tadalafil.</p>

<h2>Is it safe to take two ED drugs at once?</h2>
<p>Viagra’s FDA label says combining it with another drug of its kind, such as tadalafil, hasn’t been studied and “may further lower blood pressure,” so “the use of such combinations is not recommended.” Drug Discovery &amp; Development raised that warning about Quad in April 2026.</p>
<p>Hims’ Hard Mints also combine sildenafil and tadalafil, with vitamin B12, Hims says. Its generic tablets don’t, so it’s easier to tell what’s working and what’s causing a side effect. We found no published trial of Quad or Hard Mints for ED.</p>

<h2>Price: how big is the gap?</h2>
<p>These ranges are approximate: Hims’ prices depend on dose and plan, and sources disagree on how many Quad doses each plan includes.</p>
${h.priceBars(P)}
<ul>
<li><strong>Hims</strong> lists generic sildenafil from $4 a use (about $4–$10 a dose) and $22 a month, and daily tadalafil from $40 a month. Hard Mints start at $1.63 a use, Hims says, though another of its pages lists $6.</li>
<li><strong>MEDVi Quad</strong>: Explore Treatments (October 2026) lists 5 doses for $114 or 10 for $179 a month, about $18–$23 a dose. PV Med Center lists 10 for $119 or 20 for $199, nearer $10–$12 a dose.</li>
</ul>
<p>So five doses cost about $20–$50 as Hims generic sildenafil and about $114 as Quad. Both renew automatically.</p>

<h2>Speed, daily use and lasting longer</h2>
<p>MEDVi says Quad can start working in about 10–15 minutes (Explore Treatments); we found no trial behind the claim. Hims says sildenafil takes 30 minutes to an hour. The “up to 36 hours” in Quad’s marketing comes from tadalafil, per its FDA label, and Hims’ generic tadalafil gives that window on its own.</p>
<ul>
<li><strong>Daily:</strong> Hims sells generic daily tadalafil from $40 a month; the FDA label gives 2.5–5 mg once a day for ED. We found no daily Quad.</li>
<li><strong>Lasting longer:</strong> Hims offers options including sertraline, used off-label. MEDVi sells nothing for it.</li>
</ul>

<h2>Support, cancelling and the FDA letters</h2>
<ul>
<li><strong>Follow-up:</strong> Hims says you can message a provider at no extra cost. MEDVi describes 24/7 medical support.</li>
<li><strong>Cancelling:</strong> Explore Treatments says you can cancel any time and pay nothing if the clinician turns you down; Top10 says refunds may be limited.</li>
<li><strong>FDA letters:</strong> neither was about ED. The FDA warned Hims in September 2025 over compounded semaglutide, and MEDVi in February 2026 over how it marketed compounded weight-loss drugs.</li>
</ul>
<p>Both start with a short online consultation. A licensed clinician checks your health and other medicines before prescribing, and neither service’s ED products can be combined with nitrates.</p>`,
  picks: [
    ["hims", "Pick Hims", "You want the standard, well-studied option (FDA-approved generic sildenafil or tadalafil), the lowest price per dose, a daily tablet, or help with lasting longer.", "hims-sil"],
    ["medvi-quad", "Pick MEDVi Quad", "You want an all-in-one liquid under the tongue, your clinician agrees a combination suits you, and you’ll confirm the formula and doses before paying.", "medvi-quad"],
  ],
  faq: [
    ["Is MEDVi Quad better than Hims?", "Not for most men. Hims sells FDA-approved generics at a lower price; Quad is a compounded four-ingredient liquid with unpublished doses and no published trial."],
    ["Which is cheaper, Hims or MEDVi Quad?", "Hims, by a wide margin: generic sildenafil from about $4 a dose against roughly $10–$23 for a Quad dose. All approximate."],
    ["Is MEDVi Quad FDA-approved?", "No. Quad is compounded and not FDA-approved. Sildenafil and tadalafil are approved on their own; apomorphine is approved for Parkinson’s disease, not ED."],
    ["Does MEDVi Quad work faster than Hims?", "MEDVi says Quad works in about 10–15 minutes; Hims says sildenafil takes 30–60. We found no trial of Quad’s claim."],
  ],
  sources: [
    { title: "Hims: sildenafil", url: "https://www.hims.com/erectile-dysfunction/sildenafil" },
    { title: "Hims: Hard Mints 5-month plan and sexual health prices", url: "https://www.hims.com/shop/hard-mint-chewable-5mo" },
    { title: "Hims: Hard Mints", url: "https://www.hims.com/erectile-dysfunction/chewable-ed-meds" },
    { title: "Hims: tadalafil", url: "https://www.hims.com/erectile-dysfunction/tadalafil" },
    { title: "Hims: sertraline for PE", url: "https://hims.com/premature-ejaculation/sertraline-for-pe" },
    { title: "FDA warning letter to Hims (Sep 2025, compounded semaglutide)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/hims-hers-health-inc-dba-hims-716567-09092025" },
    { title: "Explore Treatments: MEDVi Quad review (pricing checked Oct 2026)", url: "https://www.exploretreatments.com/medvi-quad-ed-review/" },
    { title: "PV Med Center: MEDVi Quad vs Rugiet (Oct 2026)", url: "https://pvmedcenter.com/medvi-quad-vs-rugiet-ed-comparison-2026/" },
    { title: "Top10.com: MEDVi Quad review (Feb 2026)", url: "https://www.top10.com/erectile-dysfunction/reviews/medvi-quad" },
    { title: "AccessNewswire: MEDVi Quad formula update (Jul 2026)", url: "https://www.accessnewswire.com/newsroom/en/healthcare-and-pharmaceutical/medvi-quad-formula-now-includes-pt-141-and-l-citrulline-with-sildenaf-1192931" },
    { title: "MEDVi via GlobeNewswire: Quad formula update (Sep 2026)", url: "https://www.globenewswire.com/news-release/2026/09/17/3363630/0/en/medvi-quad-formula-update-confirmed-for-2026-apomorphine-replaces-pt-141-in-current-4-in-1-combination.html" },
    { title: "Drug Discovery & Development: MEDVi’s Quad, a four-drug ED cocktail (Apr 2026)", url: "https://www.drugdiscoverytrends.com/new-york-times-lauded-medvi-is-marketing-quad-a-four-drug-ed-cocktail-with-a-parkinsons-drug-component/" },
    { title: "FDA: warning letter to MEDVi, LLC (Feb 20, 2026)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/medvi-llc-dba-medvi-721455-02202026" },
    { title: "FDA label: Viagra (sildenafil), Pfizer prescribing information", url: "https://labeling.pfizer.com/ShowLabeling.aspx?id=652" },
    { title: "FDA label: Cialis (tadalafil), on DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6a6aa912-9a5d-4614-a2ce-53afb212aa12" },
    { title: "FDA: Compounding and the FDA, questions and answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    { title: "MedlinePlus: apomorphine injection", url: "https://medlineplus.gov/druginfo/meds/a604020.html" },
    { title: "MedlinePlus: bremelanotide injection", url: "https://medlineplus.gov/druginfo/meds/a619054.html" },
  ],
};
