// Head-to-head page: /compare/hims-vs-rugiet
// Format and rules for these files: site/vs/README.md
export default {
  slug: "hims-vs-rugiet",
  providers: ["hims", "rugiet"],
  updated: "2026-12-16",
  card: "FDA-approved generic tablets vs a compounded 3-in-1 blend under the tongue: what the extra cost buys, and what it doesn’t.",
  title: "Hims vs Rugiet (2026 comparison) | Rise Not Fall",
  h1: "Hims vs Rugiet",
  description: "Hims vs Rugiet on price per dose, speed, FDA status and lasting-longer options: generic tablets against a compounded 3-in-1 blend. Checked December 2026.",
  lead: "One sells the standard, FDA-approved generic tablets. The other sells a premium compounded blend that melts under your tongue. Here’s the short answer, then the detail.",
  short: [
    ["hims", "if you want FDA-approved generic tablets, the lower price, or a cheap daily option with a provider you can message."],
    ["rugiet", "if standard tablets haven’t suited you, you want a blend you take under the tongue, and you’re willing to pay a lot more per dose for it."],
  ],
  verdicts: {
    hims: { tag: "Best for proven treatment at a lower price", tone: "blue", product: "hims-sil" },
    rugiet: { tag: "Best for an all-in-one blend (premium price)", tone: "lime", product: "rugiet-ready" },
  },
  rows: [
    ["What they sell", { hims: "Generic sildenafil and tadalafil, branded Viagra and Cialis, compounded Hard Mints, lasting-longer options", rugiet: "Ready (sildenafil, tadalafil, apomorphine), Go Long, Daily Boost, Grower; all compounded" }],
    ["Format", "formats"],
    ["FDA-approved generic?", "fda"],
    ["Price per dose (approx.)", "perDose"],
    ["Price per month (approx.)", "monthly"],
    ["Speed", { hims: "Sildenafil: about 30–60 minutes, Hims says. Tadalafil: up to 36 hours (FDA label)", rugiet: "Rugiet says Ready works in about 15 minutes on average, from its own customer survey" }],
    ["Daily option", { hims: "Yes, generic daily tadalafil, from about $40 a month", rugiet: "Yes, Daily Boost chewable (tadalafil plus DHEA), compounded" }],
    ["Lasting longer", { hims: "Yes, options including sertraline (off-label)", rugiet: "Yes, Go Long (tadalafil plus paroxetine), compounded" }],
    ["Prices shown before sign-up", { hims: "Yes, “from” prices on product pages", rugiet: "Not on its product pages; shown during sign-up" }],
    ["Ongoing care", { hims: "Free messaging with a provider, Hims says", rugiet: "Unlimited follow-ups with your doctor, Rugiet says" }],
  ],
  sections: (P, h) => `
<h2>The real difference: standard generics or a compounded blend</h2>
<ul>
<li><strong>Hims</strong> is built around <strong>FDA-approved generic</strong> sildenafil and tadalafil: the same active ingredients as Viagra and Cialis, made to the same FDA standards. It also sells compounded Hard Mints.</li>
<li><strong>Rugiet</strong> sells only <strong>compounded</strong> products. Rugiet’s own pages say compounded drugs are not FDA-approved and the FDA doesn’t review them for safety, effectiveness or quality.</li>
</ul>
<p>So the choice is between the two most-studied ED medicines on their own, or a premium blend of both plus a third drug.</p>
<p>Hims got an FDA warning letter in September 2025 about compounded weight-loss drugs, not its ED products. Neither we nor WeightLossRankings (December 2026) found an FDA warning letter to Rugiet.</p>

<h2>What’s inside Rugiet Ready</h2>
<p>Ready is a mint troche that dissolves under your tongue in 5–10 minutes, Rugiet says. Ro’s review lists about 40–110 mg of sildenafil, 14–22 mg of tadalafil and 2–3 mg of apomorphine per dose, depending on strength.</p>
<ul>
<li><strong>Sildenafil and tadalafil</strong> are the active ingredients in Viagra and Cialis. They aren’t approved for use together, and no published trial has tested Ready’s combination.</li>
<li><strong>Apomorphine</strong> works on the brain rather than blood flow. In the US, its approved use is treating “off” episodes in Parkinson’s disease, not ED, and it has far less evidence for erections than sildenafil or tadalafil.</li>
</ul>
<p>With Hims you take one drug at a dose your provider can adjust, so it’s easier to tell what’s working and what’s causing a side effect.</p>

<h2>Price: how big is the gap?</h2>
<p>These ranges are approximate. Rugiet doesn’t list prices on its product pages, so its figures come from third-party reviews, which don’t fully agree.</p>
${h.priceBars(P)}
<ul>
<li><strong>Hims</strong> lists generic sildenafil from about $4 a dose and daily generic tadalafil from $40 a month, which is under $2 a day. An older Hims price guide says $79–$82, so the price depends on dose and plan.</li>
<li><strong>Rugiet</strong> Ready starts at about $7.29 a dose on a 3-month plan at the lowest strength. Innerbody lists 12 doses at about $149–$269 billed monthly, or about $96–$175 a month on a 3-month plan, depending on strength.</li>
</ul>
<p>So a Ready dose costs roughly two to five times Hims’ starting price for generic sildenafil. Rugiet currently advertises “buy 2 months, get 1 free”. Both services’ plans renew automatically, so check the renewal date and cancellation terms.</p>

<h2>Speed and how long it lasts</h2>
<p>Rugiet says Ready works in about 15 minutes on average once dissolved, but that figure comes from its own survey of 101 customers, not a controlled trial. Its FAQ still suggests taking it at least 30 minutes before sex at first, and says effects typically last 24–36 hours, thanks to the tadalafil.</p>
<p>Hims says generic sildenafil takes about 30 minutes to an hour to start working. Tadalafil can improve erections for up to 36 hours after a dose, according to its FDA label.</p>

<h2>Lasting longer: Go Long vs Hims’ options</h2>
<ul>
<li><strong>Rugiet Go Long</strong> combines tadalafil with paroxetine, an antidepressant, in one compounded tablet that dissolves under the tongue. Ro lists it from about $2.33 a dose; Innerbody’s plans work out to roughly $2.50–$7.</li>
<li><strong>Hims</strong> offers options including sertraline, a generic antidepressant. Sertraline is an FDA-approved generic, but not for this use.</li>
</ul>
<p>Both uses are off-label: no medicine is FDA-approved specifically for early ejaculation in the US, and antidepressants have their own side effects and interactions.</p>

<h2>Daily treatment and follow-up</h2>
<ul>
<li><strong>Daily option:</strong> Hims’ daily tadalafil is an FDA-approved generic and the cheapest daily option we cover. Rugiet’s Daily Boost is a compounded cinnamon chewable with tadalafil and DHEA. Innerbody lists it at about $89 a month.</li>
<li><strong>Follow-up:</strong> Hims says you can message a provider at no extra cost. Rugiet says unlimited follow-ups with your doctor are included. Both ship discreetly.</li>
</ul>
<p>Both start with a short online consultation. A licensed clinician checks your health and other medicines before prescribing, and neither service’s ED products can be combined with nitrates.</p>`,
  picks: [
    ["hims", "Pick Hims", "You want the standard, well-studied option (FDA-approved generic sildenafil or tadalafil), the lowest price per dose, or a cheap daily tablet with a provider you can message.", "hims-sil"],
    ["rugiet", "Pick Rugiet", "Standard tablets haven’t suited you, you like a dose that melts under your tongue, and you’re comfortable paying more for a compounded blend with less evidence behind it.", "rugiet-ready"],
  ],
  faq: [
    ["Is Rugiet better than Hims?", "Not for everyone. Hims suits men who want FDA-approved generics for less; Rugiet, men who want a compounded under-the-tongue blend and accept the higher price and thinner evidence."],
    ["Is Rugiet FDA-approved?", "No. All Rugiet products are compounded and not FDA-approved. Sildenafil and tadalafil are FDA-approved on their own; apomorphine is approved for Parkinson’s disease, not ED."],
    ["Which is cheaper, Hims or Rugiet?", "Hims, by a wide margin: generic sildenafil from about $4 a dose. Rugiet Ready starts at about $7.29 a dose and reaches roughly $22 at the highest strength, according to third-party reviews."],
    ["Does Rugiet Ready really work in 15 minutes?", "That’s Rugiet’s claim, from its own survey of 101 customers, not a controlled trial."],
    ["Do Hims and Rugiet both help with lasting longer?", "Yes. Rugiet sells Go Long, a compounded tadalafil and paroxetine tablet; Hims offers options including sertraline. Both uses are off-label."],
  ],
  sources: [
    { title: "Rugiet: Ready", url: "https://www.rugiet.com/erectile-dysfunction/ready" },
    { title: "Rugiet: when to expect results with Ready", url: "https://support.rugiet.com/hc/en-us/articles/47610010705043-When-should-I-expect-results-with-Rugiet-Ready-and-how-long-do-the-effects-last" },
    { title: "Rugiet: Go Long", url: "https://www.rugiet.com/premature-ejaculation/go-long" },
    { title: "Rugiet: Daily Boost", url: "https://www.rugiet.com/erectile-dysfunction/boost" },
    { title: "Ro: Rugiet review", url: "https://ro.co/erectile-dysfunction/rugiet-review/" },
    { title: "Innerbody: Rugiet reviews (May 2026)", url: "https://www.innerbody.com/rugiet-reviews" },
    { title: "WeightLossRankings: Rugiet Health review (checked Dec 2026)", url: "https://www.weightlossrankings.org/reviews/rugiet-health" },
    { title: "Hims: sildenafil", url: "https://www.hims.com/erectile-dysfunction/sildenafil" },
    { title: "Hims: tadalafil", url: "https://www.hims.com/erectile-dysfunction/tadalafil" },
    { title: "Hims: Cialis and tadalafil prices", url: "https://www.hims.com/blog/cialis-price" },
    { title: "Hims: sertraline for PE", url: "https://hims.com/premature-ejaculation/sertraline-for-pe" },
    { title: "FDA warning letter to Hims (Sep 2025, compounded semaglutide)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/hims-hers-health-inc-dba-hims-716567-09092025" },
    { title: "FDA: Compounding and the FDA, questions and answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
    { title: "FDA label: Cialis (tadalafil), on DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6a6aa912-9a5d-4614-a2ce-53afb212aa12" },
    { title: "MedlinePlus: apomorphine injection", url: "https://medlineplus.gov/druginfo/meds/a604020.html" },
  ],
};
