// /cost (calculator) and the four medication price guides: /cost/viagra, /cost/sildenafil, /cost/cialis, /cost/tadalafil.
// Figures in the copy are computed from site/cost/prices.json and providers.json, so they always match the calculator.
import { esc, ARROW, pageNode, crumbsNode, sourcesList, niceDate, countWord } from "../layout.mjs";
import { newsletterForm } from "../newsletter.mjs";
import { PRICES, DEFAULT_USES, buildOptions, calculator, calcSources, span, times, monthly, dollars, perDoseText, quoteMoney, quoteText, quoteSentence, perTablet } from "../cost/calc.mjs";

const UPDATED = "2026-12-17";
const S = PRICES.sources;
const PC = PRICES.pharmacyCheck;
const RQ = Object.fromEntries(PRICES.retail.filter((r) => r.low).map((r) => [r.med, r]));
const OQ = PRICES.otherQuotes;
const pcRows = (col) => [...PC.rows].sort((a, b) => a[col] - b[col]);
const pcList = (col) => {
  const r = pcRows(col).map((x) => `${quoteMoney(x[col])} at ${x.name}`);
  return `${r.slice(0, -1).join(", ")} and ${r.at(-1)}`;
};
const GUIDES = [
  ["/cost/viagra", "How much does Viagra cost?"],
  ["/cost/sildenafil", "How much does sildenafil cost?"],
  ["/cost/cialis", "How much does Cialis cost?"],
  ["/cost/tadalafil", "How much does tadalafil cost?"],
];

export function pages(ctx) {
  const O = buildOptions(ctx);
  const find = (med, type, provider) => O.find((o) => o.med === med && o.type === type && (!provider || o.provider === provider));
  // Price per dose and per month (at the default uses) for an option, as text.
  const dose = (o) => span(o.perDose, perDoseText);
  const month = (o, uses = DEFAULT_USES) => span(monthly(o, uses));
  const himsSil = find("sildenafil", "online-generic", "hims");
  const bcSil = find("sildenafil", "compounded", "bluechew");
  const R = {
    sil: find("sildenafil", "retail"),
    via: find("viagra", "retail"),
    tad: find("tadalafil", "retail"),
    tadD: find("tadalafil-daily", "retail"),
    cia: find("cialis", "retail"),
    ciaD: find("cialis-daily", "retail"),
  };
  const H = {
    via: find("viagra", "brand-online", "hims"),
    cia: find("cialis", "brand-online", "hims"),
    ciaD: find("cialis-daily", "brand-online", "hims"),
    tad: find("tadalafil", "online-generic", "hims"),
    tadD: find("tadalafil-daily", "online-generic", "hims"),
  };
  for (const [k, v] of Object.entries({ ...R, ...H, himsSil, bcSil })) if (!v) throw new Error(`site/pages/cost.mjs: no price option for ${k}; check site/cost/prices.json and providers.json`);
  const checked = niceDate(PRICES.checked);
  const n = DEFAULT_USES;

  const guideLinks = (path) => `<h2>More price guides</h2>
<ul>${[["/cost", "ED medication cost calculator"], ...GUIDES].filter(([p]) => p !== path).map(([p, t]) => `<li><a href="${p}">${esc(t)}</a></li>`).join("")}
<li><a href="/compare">Compare the ${countWord(ctx.providers.providers.length)} online ED services we cover</a></li>
<li><a href="/quiz/find-your-match#start">Find the service that fits you: a 1-minute quiz</a></li></ul>`;

  const faqHtml = (faq) => `<h2>Questions people ask</h2>
<div class="qa">
${faq.map(([q, a]) => `<details><summary>${esc(q)}</summary><div class="ans"><p>${a}</p></div></details>`).join("\n")}
</div>`;

  const page = ({ path, title, description, h1, lead, short, med, calcHeading, body, faq, sources, ogAlt }) => {
    const slug = path === "/cost" ? "cost" : `cost-${path.split("/").pop()}`;
    const crumbs = path === "/cost" ? [["ED medication cost calculator", "/cost"]] : [["ED medication cost calculator", "/cost"], [h1, path]];
    return {
      path,
      updated: UPDATED,
      title,
      description,
      ogTitle: h1,
      ogImage: `/og/${slug}.png`,
      ogImageAlt: ogAlt,
      scripts: ["cost.js"],
      jsonld: [pageNode({ path, name: h1, description, extra: { dateModified: UPDATED, primaryImageOfPage: { "@type": "ImageObject", url: `https://risenotfall.com/og/${slug}.png` } } }), crumbsNode(path, crumbs)],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Prices checked ${checked}</span>
    <h1>${esc(h1)}</h1>
    <p class="lead">${lead}</p>
    <div class="callout lime short-answer"><p><strong>The short answer</strong></p><ul>${short.map((s) => `<li>${s}</li>`).join("")}</ul></div>
    <p class="note">We earn a commission from some services we link to. It never decides what we show or how prices are sorted. <a href="/how-we-rank">How we rank</a>.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
${calculator(ctx, med, { heading: calcHeading })}
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
${body.trim()}
  </div>
</section>
${newsletterForm({ segment: "general", source: path, title: "Prices change. We’ll tell you.", text: "A few short welcome emails with straight answers you can actually use, then an email when prices or products change at the big ED services. Discreet subject lines, no spam, unsubscribe any time." })}
<section class="section">
  <div class="wrap narrow prose">
${faqHtml(faq)}
${guideLinks(path)}
${sourcesList(sources)}
    <p class="note">General information, not medical advice. Prescription treatment requires a licensed clinician’s approval. Never combine ED medicines with nitrates or poppers.</p>
  </div>
</section>`,
    };
  };

  // Sources: page-specific ones first, then whatever the calculator rows for these medications cite, then provider pages.
  const srcs = (ids, meds, providerIds = []) => {
    const list = [...ids.map((id) => S[id]), ...calcSources(ctx, meds)];
    for (const id of providerIds) list.push(...(ctx.provider(id).sources || []).slice(0, 1));
    const seen = new Set();
    return list.filter((s) => s && !seen.has(s.url) && seen.add(s.url));
  };

  const out = [];

  // ---------- /cost ----------
  {
    const meds = ["sildenafil", "viagra", "tadalafil", "tadalafil-daily", "cialis", "cialis-daily"];
    const row = (label, retail, online, link) => `<tr><th scope="row"><a href="${link}">${esc(label)}</a></th><td>${retail}</td><td>${online}</td></tr>`;
    out.push(
      page({
        path: "/cost",
        title: "ED Medication Cost Calculator | Rise Not Fall",
        description: "See what Viagra, Cialis and their generics really cost a month at your usage, at US pharmacies and online services, with every price sourced and dated.",
        h1: "ED medication cost calculator",
        lead: "Tell us how often you’d use it. We’ll show what each option costs a month and a year, at a pharmacy and online, cheapest first.",
        short: [
          `Generic is where the savings are. At ${n} times a month, generic sildenafil costs about <strong>${month(R.sil)}</strong> a month at a pharmacy; brand Viagra about <strong>${month(R.via)}</strong>.`,
          `Daily generic tadalafil runs about <strong>${month(R.tadD)}</strong> a month at a pharmacy, depending on where you buy and whether you use a discount price.`,
          `Online services cost more per dose than the cheapest pharmacies, but the online visit and delivery come with them.`,
        ],
        med: "sildenafil",
        calcHeading: "What will it cost you?",
        ogAlt: "ED medication cost calculator by Rise Not Fall",
        sources: srcs(["edrugstore-viagra", "healthline-insurance", "cliniclayer-sildenafil", "goodrx-cialis"], meds),
        body: `
<h2>Viagra vs Cialis: which costs less?</h2>
<p>Brand-name Cialis usually costs less per dose than brand-name Viagra, but both cost many times more than their generics. Here is the monthly cost at ${n} doses a month, or 30 for daily treatment, from the same price data as the calculator.</p>
<div class="table-scroll" role="region" aria-label="Monthly cost of each ED medication" tabindex="0">
<table class="price-table">
<thead><tr><th scope="col">Medication</th><th scope="col">Pharmacy, per month</th><th scope="col">Online, per month</th></tr></thead>
<tbody>
${row("Sildenafil (generic Viagra)", month(R.sil), month(himsSil), "/cost/sildenafil")}
${row("Viagra (brand)", month(R.via), month(H.via), "/cost/viagra")}
${row("Tadalafil as needed (generic Cialis)", month(R.tad), month(H.tad), "/cost/tadalafil")}
${row("Tadalafil daily", month(R.tadD), month(H.tadD), "/cost/tadalafil")}
${row("Cialis as needed (brand)", month(R.cia), month(H.cia), "/cost/cialis")}
${row("Cialis daily (brand)", month(R.ciaD), month(H.ciaD), "/cost/cialis")}
</tbody>
</table>
</div>
<p class="note">Online prices are from Hims, the only service we cover that sells both the generics and the brands. Pharmacy prices are cash prices without insurance and don’t include the visit for a prescription.</p>
<h2>What changes the price</h2>
<ul>
<li><strong>Brand or generic.</strong> Generic sildenafil and tadalafil are FDA-approved and contain the same active ingredients as Viagra and Cialis. Viagra’s patent ended in 2017 and generic Cialis arrived in 2018, which is why the generics are so much cheaper.</li>
<li><strong>Where you buy.</strong> In ${PC.who}’s ${PC.month} check, the same Viagra tablet cost ${dollars(R.via.perDose.low)} at the cheapest of five big pharmacies and ${dollars(R.via.perDose.high)} at the most expensive.</li>
<li><strong>Discount prices.</strong> Free discount cards and price-comparison sites can cut generic prices a lot. For tadalafil, the gap between the lowest discount price and the full cash price is tens of dollars a tablet.</li>
<li><strong>How often you use it.</strong> As-needed treatment costs per dose, so the bill follows how often you use it. Daily treatment is 30 doses a month, which can still cost less with cheap generic tablets. Which one suits you is a clinician’s call.</li>
<li><strong>Compounded products.</strong> Several online services sell compounded tablets, chews and mixes. They are not FDA-approved and are not the same as Viagra, Cialis or their generics. The calculator labels them and can hide them.</li>
</ul>
<h2>Does insurance cover ED medication?</h2>
<p>Usually not. Healthline notes that most insurance plans, Medicare included, don’t usually cover ED medication, though some Medicare Part C and Part D plans may cover some generics. Ask your plan before you rely on it. The prices here are what you pay without insurance.</p>`,
        faq: [
          ["What is the cheapest ED medication?", `Generic sildenafil is usually the cheapest per dose. In ${PC.month} it cost ${dose(R.sil)} a tablet at five big US pharmacies, without insurance. You still need a prescription.`],
          ["Is it cheaper to buy ED medication online?", `Not per dose: the cheapest pharmacies charge less. Online services cost more per dose but include the online visit and delivery, which a pharmacy price doesn’t. Use the calculator to compare both at your usage.`],
          ["Why do prices differ so much between pharmacies?", `Pharmacies set their own cash prices. For brand Viagra, the five pharmacies ${PC.who} checked ranged from ${dollars(R.via.perDose.low)} to ${dollars(R.via.perDose.high)} a tablet in ${PC.month}.`],
          ["How often are these prices checked?", `We checked every price on ${checked}. Online service prices are re-checked when we update our comparisons. Each seller sets the final price.`],
        ],
      }),
    );
  }

  // ---------- /cost/viagra ----------
  out.push(
    page({
      path: "/cost/viagra",
      title: "How Much Does Viagra Cost? Prices Compared | Rise Not Fall",
      description: `Brand Viagra costs about ${dollars(R.via.perDose.low)}–${dollars(R.via.perDose.high)} a tablet at US pharmacies without insurance. See monthly costs at your usage, online prices and the generic.`,
      h1: "How much does Viagra cost?",
      lead: "Brand-name Viagra is one of the most expensive ways to treat ED. Here’s what it costs a tablet, a month and a year, and how much the generic saves.",
      short: [
        `Brand Viagra costs about <strong>${dose(R.via)}</strong> a tablet at big US pharmacies without insurance (${PC.month}).`,
        `Through Hims, brand Viagra is about <strong>${dose(H.via)}</strong> a dose.`,
        `Generic sildenafil has the same active ingredient and costs about <strong>${dose(R.sil)}</strong> a tablet at the same pharmacies.`,
        `At ${n} times a month, that’s about <strong>${month(R.via)}</strong> a month for brand Viagra vs <strong>${month(R.sil)}</strong> for generic sildenafil.`,
      ],
      med: "viagra",
      calcHeading: "What will Viagra cost you?",
      ogAlt: "How much does Viagra cost? Prices by Rise Not Fall",
      sources: srcs(["edrugstore-viagra", "drugs-viagra", "hims-viagra", "healthline-viagra", "healthline-insurance", "cliniclayer-sildenafil"], ["viagra", "sildenafil"]),
      body: `
<h2>Viagra prices at big US pharmacies</h2>
<p>${PC.who} checked the cash price of Viagra 100 mg at five big pharmacies in ${PC.month}. These are prices without insurance, before the cost of the visit for a prescription.</p>
<div class="table-scroll" role="region" aria-label="Viagra 100 mg price per tablet by pharmacy" tabindex="0">
<table class="price-table">
<thead><tr><th scope="col">Pharmacy</th><th scope="col">Viagra 100 mg</th><th scope="col">Generic sildenafil 100 mg</th></tr></thead>
<tbody>
${pcRows("viagra").map((x) => `<tr><th scope="row">${esc(x.name)}</th><td>${quoteMoney(x.viagra)}</td><td>${quoteMoney(x.sildenafil)}</td></tr>`).join("\n")}
</tbody>
</table>
</div>
<p class="note">Price per tablet. Source: ${PC.who}, ${PC.month}. ${OQ.drugsViagra.who} lists brand Viagra at about ${quoteMoney(OQ.drugsViagra.price)} a tablet.</p>
<p>Two things stand out. Where you buy matters: the cheapest pharmacy charged about ${dollars(R.via.perDose.high - R.via.perDose.low)} less a tablet than the most expensive. And the generic costs a tiny fraction of the brand everywhere.</p>
<h2>Why Viagra costs so much more than sildenafil</h2>
<p>Viagra is Pfizer’s brand of sildenafil. Its patent ended in 2017, and since then other makers have sold FDA-approved generic sildenafil with the same active ingredient. Competition pushed the generic price down to a dollar or two a tablet, while the brand kept its price.</p>
<p>So the main reason to pay for brand Viagra is preference. If cost matters to you, ask your clinician whether generic sildenafil is right for you; that is the single biggest saving there is.</p>
<h2>Viagra online vs at a pharmacy</h2>
<p>Online services don’t make brand Viagra cheaper. Hims lists it at about ${dose(H.via)} a dose, more than any of the five pharmacies above. What an online service adds is the prescription: the online visit, the clinician’s decision and delivery come with the price. At a pharmacy you need a prescription first, from your own doctor or a telehealth visit, which the pharmacy price doesn’t include.</p>
<p>Online services are cheaper for generics and compounded products. The calculator shows both, labeled.</p>
<h2>Does insurance cover Viagra?</h2>
<p>Often not. Healthline notes that most insurance plans, Medicare included, don’t usually cover ED medication, though some Medicare Part C and Part D plans may cover some generic versions. Check with your plan; if it does cover ED treatment, the generic is the likelier one to be covered.</p>
<h2>How to pay less for Viagra</h2>
<ul>
<li><strong>Ask about generic sildenafil.</strong> Same active ingredient, FDA-approved, a small fraction of the price.</li>
<li><strong>Compare pharmacies.</strong> The same tablet varied by about ${dollars(R.via.perDose.high - R.via.perDose.low)} between the five pharmacies above.</li>
<li><strong>Check discount cards and the maker’s savings offers.</strong> Viagra’s website has its own savings terms; read them before you buy.</li>
<li><strong>Buy only from licensed US pharmacies.</strong> Very cheap “Viagra” from unverified websites can be fake.</li>
</ul>`,
      faq: [
        ["How much is one Viagra pill?", `About ${dose(R.via)} for a 100 mg tablet at big US pharmacies in ${PC.month}, without insurance. Through Hims it was about ${dose(H.via)} a dose.`],
        ["Is generic sildenafil the same as Viagra?", "It has the same active ingredient, sildenafil, and is FDA-approved. Your clinician can tell you whether it’s right for you."],
        ["Is BlueChew the same as Viagra?", "No. BlueChew sells compounded tablets. Compounded products are made by pharmacies for individual patients and are not FDA-approved, so they are not the same as Viagra or generic sildenafil."],
        ["Why is Viagra so expensive?", "It’s the brand-name version. Generic sildenafil arrived after the patent ended in 2017 and costs far less, but the brand kept a high price."],
      ],
    }),
  );

  // ---------- /cost/sildenafil ----------
  out.push(
    page({
      path: "/cost/sildenafil",
      title: "Sildenafil Cost: What Generic Viagra Costs | Rise Not Fall",
      description: `Generic sildenafil costs about ${perDoseText(R.sil.perDose.low)}–${perDoseText(R.sil.perDose.high)} a tablet at big US pharmacies. Compare pharmacy and online prices and see your monthly cost.`,
      h1: "How much does sildenafil cost?",
      lead: "Generic sildenafil is the cheapest way to get the active ingredient in Viagra. Here’s what it costs at pharmacies and online, a dose and a month.",
      short: [
        `At big US pharmacies, generic sildenafil 100 mg costs about <strong>${dose(R.sil)}</strong> a tablet without insurance (${PC.month}).`,
        `Online, Hims lists FDA-approved generic sildenafil at <strong>${dose(himsSil)}</strong> a dose, with the online visit included.`,
        `BlueChew’s compounded sildenafil is <strong>${dose(bcSil)}</strong> a dose. It’s compounded, so not FDA-approved.`,
        `At ${n} times a month: about <strong>${month(R.sil)}</strong> a month at a pharmacy or <strong>${month(himsSil)}</strong> through Hims.`,
      ],
      med: "sildenafil",
      calcHeading: "What will sildenafil cost you?",
      ogAlt: "How much does sildenafil cost? Prices by Rise Not Fall",
      sources: srcs(["edrugstore-viagra", "drugs-sildenafil", "hims-sildenafil", "healthline-insurance", "cliniclayer-sildenafil"], ["sildenafil"], ["bluechew"]),
      body: `
<h2>Sildenafil prices at big US pharmacies</h2>
<p>In ${PC.who}’s ${PC.month} check of five big pharmacies, a 100 mg tablet of generic sildenafil cost ${pcList("sildenafil")}. These are cash prices without insurance, before the visit for a prescription.</p>
<p>Drugs.com shows the same pattern: buying more tablets at once usually lowers the price per tablet, and the 100 mg tablet often costs about the same as lower strengths. Your clinician decides the strength; the price shouldn’t.</p>
<h2>Sildenafil vs Viagra: same ingredient, very different price</h2>
<p>Sildenafil is the active ingredient in Viagra. Since Viagra’s patent ended in 2017, FDA-approved generic sildenafil has been sold by many makers, and the price fell to a dollar or two a tablet. Brand Viagra still costs about ${dose(R.via)} a tablet at the same pharmacies. See <a href="/cost/viagra">how much Viagra costs</a>.</p>
<h2>Pharmacy or online?</h2>
<p>The cheapest pharmacies beat online services on price per dose. At ${n} doses a month, a pharmacy works out at about ${month(R.sil)}, and Hims at about ${month(himsSil)}. What the online price adds is the prescription: an online visit with a licensed clinician and delivery. At a pharmacy you first need a prescription from your own doctor or a telehealth visit, which isn’t in the pharmacy price.</p>
<h2>Compounded “sildenafil” products</h2>
<p>Several online services sell compounded tablets, chews and mixes that contain sildenafil, sometimes with tadalafil or other ingredients. They are made by pharmacies for individual patients and are not FDA-approved, so they are not the same as generic sildenafil. BlueChew SIL, for example, costs ${dose(bcSil)} a dose. The calculator shows these labeled; tick “Compounded mixes” to include the multi-ingredient ones.</p>
<h2>Does insurance cover sildenafil?</h2>
<p>Often not for ED. Healthline notes that most insurance plans, Medicare included, don’t usually cover ED medication, though some Medicare Part C and Part D plans may cover some generic versions. At a dollar or two a tablet, many people simply pay cash.</p>`,
      faq: [
        ["How much is one sildenafil pill?", `About ${dose(R.sil)} for a 100 mg tablet at big US pharmacies in ${PC.month}, without insurance. Online, Hims lists ${dose(himsSil)} a dose.`],
        ["Is sildenafil cheaper than Viagra?", `Much cheaper. At the same five pharmacies, brand Viagra cost ${dose(R.via)} a tablet and generic sildenafil ${dose(R.sil)}.`],
        ["Do I need a prescription for sildenafil?", "Yes, in the US. A licensed clinician has to decide whether it’s safe and right for you, in person or through an online visit."],
        ["Is compounded sildenafil the same as generic sildenafil?", "No. Compounded products are not FDA-approved. Generic sildenafil is FDA-approved."],
      ],
    }),
  );

  // ---------- /cost/cialis ----------
  out.push(
    page({
      path: "/cost/cialis",
      title: "How Much Does Cialis Cost? Prices Compared | Rise Not Fall",
      description: `Brand Cialis costs about ${dollars(R.ciaD.perDose.low * 30)}–${dollars(R.ciaD.perDose.high * 30)} for 30 daily tablets at US pharmacies. See as-needed and daily costs, online prices and the generic.`,
      h1: "How much does Cialis cost?",
      lead: "Brand-name Cialis comes as an as-needed tablet and a low-dose daily tablet, and they’re priced very differently. Here’s what each costs, and what the generic saves.",
      short: [
        `Daily Cialis 5 mg costs about <strong>${month(R.ciaD)}</strong> for 30 tablets at US pharmacies without insurance.`,
        `As-needed Cialis 20 mg is roughly <strong>${dose(R.cia)}</strong> a tablet. Sources disagree a lot on this one.`,
        `Through Hims, brand Cialis is <strong>${dose(H.cia)}</strong> a dose, or <strong>${month(H.ciaD)}</strong> a month daily.`,
        `Generic tadalafil has the same active ingredient: about <strong>${month(R.tadD)}</strong> a month daily at a pharmacy, depending on discounts.`,
      ],
      med: "cialis",
      calcHeading: "What will Cialis cost you?",
      ogAlt: "How much does Cialis cost? Prices by Rise Not Fall",
      sources: srcs(["goodrx-cialis", "mnt-cialis", "ro-cialis", "medfinder-cialis", "hims-cialis", "healthline-insurance"], ["cialis", "cialis-daily", "tadalafil", "tadalafil-daily"]),
      body: `
<h2>Cialis prices at US pharmacies</h2>
<p>For daily Cialis 5 mg, ${quoteSentence(RQ["cialis-daily"].low)}, and ${quoteSentence(RQ["cialis-daily"].high)}. That’s about ${dose(R.ciaD)} a tablet.</p>
<p>For as-needed Cialis 20 mg, the figures we found don’t agree: ${quoteSentence(RQ.cialis.low)}, while ${quoteSentence(RQ.cialis.high)}. We show that as an approximate range, ${dose(R.cia)} a tablet. Ask two or three pharmacies for a quote before you buy.</p>
<h2>As-needed or daily: how the cost adds up</h2>
<p>As-needed Cialis costs per dose, so your bill follows how often you use it: at ${n} doses a month, roughly ${month(R.cia)}. Daily Cialis is 30 low-dose tablets a month whether you have sex or not: about ${month(R.ciaD)} at a pharmacy. Which one is right for you is a clinician’s decision; the calculator shows what each would cost.</p>
<h2>Cialis vs generic tadalafil</h2>
<p>Tadalafil is the active ingredient in Cialis. FDA-approved generics have been sold since 2018 and cost far less: daily generic tadalafil 5 mg runs about ${dose(R.tadD)} a tablet at pharmacies, and as-needed 20 mg about ${dose(R.tad)}, with the low end at discount prices. See <a href="/cost/tadalafil">how much tadalafil costs</a>.</p>
<h2>Cialis online</h2>
<p>Hims lists brand Cialis at ${dose(H.cia)} a dose as needed and ${month(H.ciaD)} a month daily. That can be cheaper than some pharmacies for as-needed use, and it includes the online visit and delivery. For the generic, Hims lists ${dose(H.tad)} a dose as needed and about ${dose(H.tadD)} a day daily.</p>
<h2>Does insurance cover Cialis?</h2>
<p>For ED, usually not. Healthline notes that most insurance plans, Medicare included, don’t usually cover ED medication, though some Medicare plans may cover some generics. Daily tadalafil is also used for an enlarged prostate, and coverage can differ for that use; ask your plan.</p>`,
      faq: [
        ["How much is one Cialis pill?", `About ${dose(R.ciaD)} for a 5 mg daily tablet at US pharmacies. As-needed 20 mg tablets are roughly ${dose(R.cia)}, but sources disagree.`],
        ["Is Cialis cheaper than Viagra?", `Per dose, usually yes. At ${n} doses a month, brand Viagra costs about ${month(R.via)} at a pharmacy and as-needed Cialis roughly ${month(R.cia)}. Both generics cost far less.`],
        ["Is generic tadalafil the same as Cialis?", "It has the same active ingredient, tadalafil, and is FDA-approved. Your clinician can tell you whether it’s right for you."],
        ["Is daily Cialis more expensive?", `Daily treatment is 30 tablets a month, so it can cost more in total: about ${month(R.ciaD)} a month for brand Cialis at a pharmacy. With generic tadalafil it can be much less.`],
      ],
    }),
  );

  // ---------- /cost/tadalafil ----------
  {
    const lowUses = Math.round(H.tadD.perDose.low * 30 / H.tad.perDose.low);
    const highUses = Math.round(H.tadD.perDose.high * 30 / H.tad.perDose.high);
    out.push(
      page({
        path: "/cost/tadalafil",
        title: "Tadalafil Cost: Generic Cialis Prices | Rise Not Fall",
        description: `Generic tadalafil costs from about ${perDoseText(R.tadD.perDose.low)} a daily 5 mg tablet at US pharmacies. Compare as-needed and daily prices, pharmacy vs online, at your usage.`,
        h1: "How much does tadalafil cost?",
        lead: "Generic tadalafil is the same active ingredient as Cialis for a fraction of the price, but what you pay depends on the strength, where you buy and whether you use a discount price.",
        short: [
          `Daily tadalafil 5 mg costs about <strong>${dose(R.tadD)}</strong> a tablet at US pharmacies, from discount prices to full cash price.`,
          `As-needed tadalafil 20 mg costs about <strong>${dose(R.tad)}</strong> a tablet. Discount prices make a huge difference.`,
          `Online, Hims lists generic tadalafil at <strong>${dose(H.tad)}</strong> a dose as needed and about <strong>${month(H.tadD)}</strong> a month daily.`,
          `Brand Cialis costs much more: about <strong>${month(R.ciaD)}</strong> a month daily at a pharmacy.`,
        ],
        med: "tadalafil",
        calcHeading: "What will tadalafil cost you?",
        ogAlt: "How much does tadalafil cost? Prices by Rise Not Fall",
        sources: srcs(["drugs-tadalafil", "singlecare-tadalafil", "goodrx-cialis", "hims-cialis", "mnt-cialis", "healthline-insurance"], ["tadalafil", "tadalafil-daily", "cialis-daily"], ["bluechew"]),
        body: `
<h2>Tadalafil prices at US pharmacies</h2>
<p>Generic tadalafil prices vary more than almost any other ED medicine, because the gap between discount prices and full cash prices is huge:</p>
<ul>
<li><strong>Daily 5 mg:</strong> ${RQ["tadalafil-daily"].low.who} lists ${quoteText(RQ["tadalafil-daily"].low)} (${RQ["tadalafil-daily"].low.what}). ${RQ["tadalafil-daily"].high.who} shows ${quoteText(RQ["tadalafil-daily"].high)} (${RQ["tadalafil-daily"].high.what}). That’s ${dose(R.tadD)} a tablet.</li>
<li><strong>As-needed 20 mg:</strong> ${RQ.tadalafil.low.who} lists ${quoteText(RQ.tadalafil.low)} (${RQ.tadalafil.low.what}), about ${quoteMoney(perTablet(RQ.tadalafil.low))} each. ${RQ.tadalafil.high.who} shows ${quoteText(RQ.tadalafil.high)} (${RQ.tadalafil.high.what}). That’s ${dose(R.tad)} a tablet.</li>
</ul>
<p>The lesson: never pay the first price you’re quoted for generic tadalafil. Compare pharmacies and check a free discount card or price-comparison site before you fill the prescription.</p>
<h2>Daily or as-needed: when does daily cost less?</h2>
<p>Daily tadalafil is 30 low-dose tablets a month; as-needed is a higher dose only when you need it. At Hims’s prices (about ${dose(H.tadD)} a day daily, ${dose(H.tad)} a dose as needed), daily costs the same as or less than as-needed once you’d use it more than about ${lowUses} to ${highUses} times a month. Below that, as-needed is cheaper. Price is only one part of the decision, and which suits you is a clinician’s call.</p>
<h2>Tadalafil vs Cialis</h2>
<p>Tadalafil is the active ingredient in Cialis. FDA-approved generics have been on sale since 2018. Brand Cialis still costs about ${dose(R.ciaD)} a daily 5 mg tablet at pharmacies, against ${dose(R.tadD)} for the generic. See <a href="/cost/cialis">how much Cialis costs</a>.</p>
<h2>Compounded tadalafil</h2>
<p>Several online services sell compounded tadalafil chews and tablets, alone or mixed with other ingredients. They are not FDA-approved and are not the same as generic tadalafil. The calculator shows them labeled, and you can hide them.</p>
<h2>Does insurance cover tadalafil?</h2>
<p>For ED, often not: Healthline notes that most plans, Medicare included, don’t usually cover ED medication, though some Medicare plans may cover some generics. Daily tadalafil is also used for an enlarged prostate, which plans may treat differently. Ask your plan.</p>`,
        faq: [
          ["How much is one tadalafil pill?", `About ${dose(R.tadD)} for a 5 mg daily tablet and ${dose(R.tad)} for a 20 mg tablet at US pharmacies, from discount prices to full cash price.`],
          ["Is tadalafil cheaper than sildenafil?", `Per tablet at the cheapest pharmacies they’re close: sildenafil 100 mg cost ${dose(R.sil)} in ${PC.month}. Tadalafil’s full cash prices can be much higher, so compare before you buy.`],
          ["Is daily tadalafil cheaper than as-needed?", `At Hims’s prices, daily costs about the same once you’d use as-needed tadalafil more than about ${lowUses} to ${highUses} times a month. Your clinician decides which is right for you.`],
          ["Is compounded tadalafil the same as generic tadalafil?", "No. Compounded products are not FDA-approved. Generic tadalafil is FDA-approved."],
        ],
      }),
    );
  }

  return out;
}
