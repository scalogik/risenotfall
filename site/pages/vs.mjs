// Head-to-head comparison pages ("X vs Y vs Z"). One entry in VS = one page at /compare/<slug>.
// Facts and prices come from public/data/providers.json, so they stay in step with /compare.
import { esc, ARROW, crumbsNode, sourcesList, niceDate, range, SITE, FORMAT_LABEL, fdaBadge } from "../layout.mjs";
import { newsletterForm } from "../newsletter.mjs";

const VS = [
  {
    slug: "rugiet-vs-bluechew-vs-hims",
    providers: ["hims", "bluechew", "rugiet"],
    updated: "2026-12-14",
    title: "Rugiet vs BlueChew vs Hims (2026 comparison) | Rise Not Fall",
    h1: "Rugiet vs BlueChew vs Hims",
    description: "Rugiet, BlueChew and Hims compared on price per dose, speed, format and FDA status, with a clear pick for every type of buyer. Prices checked this month.",
    lead: "Three of the biggest names in online ED treatment, and they’re more different than their ads suggest. Here’s the short answer, then everything behind it.",
    short: [
      ["hims", "if you want FDA-approved generic tablets, a daily option or ongoing chats with a provider."],
      ["bluechew", "if you want the cheapest, simplest chewable and don’t mind that it’s compounded."],
      ["rugiet", "if you want a premium under-the-tongue blend built for speed, and you’ll pay more for it."],
    ],
    verdicts: {
      hims: { tag: "Best for proven, standard treatment", tone: "blue", product: "hims-tad" },
      bluechew: { tag: "Best for lowest price", tone: "lime", product: "bc-sil" },
      rugiet: { tag: "Best for speed (provider’s claim)", tone: "ink", product: "rugiet-ready" },
    },
    rows: [
      ["What they sell", { hims: "Generic sildenafil and tadalafil, Hard Mints, lasting-longer options", bluechew: "Chewable sildenafil, tadalafil, vardenafil, DailyTAD and GOLD combos", rugiet: "Ready (3-in-1 blend), Go Long, Daily Boost" }],
      ["Format", "formats"],
      ["FDA-approved generic?", "fda"],
      ["Price per dose", "perDose"],
      ["Price per month", "monthly"],
      ["Speed", { hims: "Sildenafil: take about 1 hour before. Tadalafil: works for up to 36 hours", bluechew: "Depends on the drug you choose, as with tablets", rugiet: "Rugiet says Ready can work in about 15 minutes" }],
      ["Daily option", { hims: "Yes, daily tadalafil", bluechew: "Yes, DailyTAD", rugiet: "Yes, Daily Boost" }],
      ["Lasting longer", { hims: "Yes, separate options", bluechew: "No", rugiet: "Yes, Go Long" }],
      ["Ongoing care", { hims: "Provider messaging in the app", bluechew: "Consult included, 24/7 support advertised", rugiet: "Consult included" }],
    ],
    sections: (P) => `
<h2>The biggest difference: what’s actually in the box</h2>
<p>This is the part most comparisons skip, and it matters more than price.</p>
<ul>
<li><strong>Hims</strong> sells <strong>FDA-approved generic</strong> sildenafil and tadalafil. They contain the same active ingredient as Viagra and Cialis and meet the same FDA standards. Hims also sells Hard Mints, which are compounded.</li>
<li><strong>BlueChew</strong> sells only <strong>compounded</strong> chewables. A pharmacy mixes the active drug into a chewable tablet. In September 2025 the FDA sent BlueChew a warning letter over marketing lines that compared its chews to branded drugs.</li>
<li><strong>Rugiet</strong> sells <strong>compounded</strong> blends that dissolve under the tongue. Its flagship, Ready, combines sildenafil, tadalafil and apomorphine in one dose.</li>
</ul>
<p>Compounded products aren’t FDA-approved, and the FDA doesn’t review them for safety, effectiveness or quality before they’re sold. Extra ingredients such as apomorphine also have far less evidence for ED than sildenafil or tadalafil. That doesn’t make BlueChew or Rugiet bad choices: plenty of men like a chewable, or a blend that feels faster. It means you should choose them knowing what they are.</p>

<h2>Price: which is cheapest?</h2>
<p>Per dose, BlueChew and Hims start in roughly the same place. Rugiet is the premium option.</p>
${priceBars(P)}
<ul>
<li><strong>BlueChew</strong> has the lowest way in: plans from about ${P.bluechew.monthly.low ? `$${P.bluechew.monthly.low}` : ""} a month, and roughly $2–$5 per chew for the single-drug options. The GOLD combination costs much more.</li>
<li><strong>Hims</strong> generic sildenafil starts at about $4 a dose, and daily tadalafil works out under $3 a day (about $79–$82 a month).</li>
<li><strong>Rugiet</strong> Ready starts at about $7.29 a dose on a 3-month plan and climbs with strength, so expect to pay two to five times more per dose than a standard generic.</li>
</ul>
<p>With all three, longer plans lower the price per dose, and plans renew automatically, so check the renewal date before you buy.</p>

<h2>Speed and how long it lasts</h2>
<p>How fast any of these works depends mostly on the drug inside it, not the brand. Sildenafil is usually taken about an hour before sex and lasts a few hours. Tadalafil can improve erections for up to 36 hours after a dose, according to its FDA label, which is why it suits a spontaneous weekend.</p>
<p>Rugiet’s pitch is speed: it says Ready can work in about 15 minutes because it dissolves under the tongue. That’s the company’s claim; we haven’t seen independent trials of the blend. BlueChew’s chewables contain the same drug classes as the tablets, so pick sildenafil for a shorter window or tadalafil for a longer one.</p>

<h2>Format and everyday experience</h2>
<ul>
<li><strong>Hims:</strong> tablets you swallow, managed in an app where you can message a provider. Good if you want follow-up and dose changes.</li>
<li><strong>BlueChew:</strong> flavored chewables, no water needed, sent monthly. BlueChew says you can pause or cancel any time.</li>
<li><strong>Rugiet:</strong> a dose that melts under the tongue. Easy to take discreetly; the blend is made for you by a compounding pharmacy.</li>
</ul>
<p>All three require a short online consultation. A licensed clinician checks your health and other medicines before prescribing anything, and none of these can be combined with nitrates.</p>

<h2>Daily use and lasting longer</h2>
<p>If you’d rather not time a dose, all three offer a daily option: generic daily tadalafil from Hims, DailyTAD from BlueChew and Daily Boost from Rugiet. Only the Hims option is an FDA-approved generic.</p>
<p>If you also want to last longer, BlueChew doesn’t offer a treatment for that. Rugiet’s Go Long combines tadalafil with paroxetine, and Hims offers options such as sertraline. Both of those uses are off-label: no medicine is FDA-approved specifically for early ejaculation.</p>`,
    picks: [
      ["hims", "Pick Hims", "You want the standard, well-studied option (FDA-approved generics), a daily tablet, or a provider you can message when something needs adjusting.", "hims-tad"],
      ["bluechew", "Pick BlueChew", "You want the lowest monthly price, you like the idea of a chewable, and you’re fine with a compounded product.", "bc-sil"],
      ["rugiet", "Pick Rugiet", "You want something that feels fast and premium, you’re comfortable with a compounded blend, and price isn’t the main concern.", "rugiet-ready"],
    ],
    faq: [
      ["Is BlueChew the same as Viagra?", "No. BlueChew’s SIL chew contains sildenafil, the active ingredient in Viagra, but it’s a compounded chewable made by a pharmacy, not an FDA-approved drug. The FDA has warned BlueChew about marketing that suggested otherwise."],
      ["Is Rugiet FDA-approved?", "No. Rugiet’s products are compounded. Their main ingredients are used in FDA-approved medicines, but the blends themselves haven’t been through FDA approval."],
      ["Is Hims legit?", "Hims is a US telehealth company whose licensed clinicians prescribe after an online consultation. Its generic sildenafil and tadalafil are FDA-approved; some of its other products, like Hard Mints, are compounded."],
      ["Which is cheapest?", "For the lowest monthly bill, BlueChew. Per dose, BlueChew and Hims generics start at similar prices. Rugiet usually costs the most per dose."],
      ["Do I need a prescription?", "Yes, for all three. Each includes an online consultation, and a licensed clinician decides whether a prescription is right for you."],
    ],
    sources: [
      { title: "FDA warning letter to BlueChew (Sep 2025)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/dermacare-llc-dba-bluechew-716698-09092025" },
      { title: "FDA: Compounding and the FDA, questions and answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { title: "FDA: Generic drug facts", url: "https://www.fda.gov/drugs/generic-drugs/generic-drug-facts" },
      { title: "FDA label: Cialis (tadalafil), on DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6a6aa912-9a5d-4614-a2ce-53afb212aa12" },
      { title: "Ro: Rugiet review (products and prices)", url: "https://ro.co/erectile-dysfunction/rugiet-review/" },
      { title: "BlueChew: cost, what you need to know", url: "https://bluechew.com/our-stories/bluechew-cost-what-you-need-to-know" },
      { title: "Hims: Cialis and tadalafil prices", url: "https://www.hims.com/blog/cialis-price" },
      { title: "Hims: sildenafil", url: "https://www.hims.com/erectile-dysfunction/sildenafil" },
    ],
  },
];

// Per-dose price ranges drawn as bars on a shared $0–$25 scale.
function priceBars(P) {
  const max = 25;
  const order = Object.keys(P);
  return `<div class="price-bars" role="img" aria-label="Price per dose: ${order.map((id) => `${P[id].name} ${range(P[id].perDose)}`).join(", ")}">
${order
  .map((id) => {
    const r = P[id].perDose;
    const left = (r.low / max) * 100, width = ((Math.min(r.high ?? r.low, max) - r.low) / max) * 100;
    return `  <div class="bar-row"><span class="bar-name">${esc(P[id].name)}</span><span class="bar-track"><span class="bar-fill" style="left:${left.toFixed(1)}%;width:${Math.max(width, 3).toFixed(1)}%"></span></span><span class="bar-val">${range(r)}</span></div>`;
  })
  .join("\n")}
  <div class="bar-axis" aria-hidden="true"><span>$0</span><span>$5</span><span>$10</span><span>$15</span><span>$20</span><span>$25</span></div>
</div>`;
}

export function pages(ctx) {
  return VS.map((v) => {
    const path = `/compare/${v.slug}`;
    const P = Object.fromEntries(v.providers.map((id) => [id, ctx.provider(id)]));
    const go = (id, place) => `/go/${id}?q=vs&amp;r=${v.slug}&amp;p=${place}`;
    const formats = (p) => [...new Set(p.products.filter((x) => x.use !== "pe").map((x) => x.format))].map((f) => FORMAT_LABEL[f]).join(", ");
    const cell = (key, id) => {
      const p = P[id];
      if (typeof key === "object") return esc(key[id]);
      if (key === "formats") return esc(formats(p));
      if (key === "fda") return p.fdaGeneric ? `<span class="badge fda">Yes, generic tablets</span>` : `<span class="badge comp">Compounded only</span>`;
      if (key === "perDose") return `<strong>${range(p.perDose)}</strong>`;
      if (key === "monthly") return `<strong>${range(p.monthly)}</strong>`;
    };

    const verdictCards = v.providers
      .map((id, i) => {
        const p = P[id], vd = v.verdicts[id], prod = p.products.find((x) => x.id === vd.product);
        return `<article class="card verdict tone-${vd.tone}">
  <div class="verdict-head"><span class="verdict-tag">${esc(vd.tag)}</span><span class="tag">Sponsored</span></div>
  <h3>${esc(p.name)}</h3>
  <p class="product">${esc(prod.name)} · ${esc(FORMAT_LABEL[prod.format])}</p>
  <div>${fdaBadge(prod.fda)}</div>
  <ul class="facts"><li><span>Per dose</span><strong>${range(prod.perDose || p.perDose)}</strong></li><li><span>Per month</span><strong>${range(p.monthly)}</strong></li><li><span>Daily option</span><strong>Yes</strong></li></ul>
  <a class="btn ${i === 0 ? "btn-blue" : "btn-line"} btn-block" href="${go(id, `card-${i + 1}`)}" rel="sponsored nofollow">See ${esc(p.name)} ${ARROW}</a>
</article>`;
      })
      .join("\n");

    const table = `<div class="table-block" data-table-block>
  <div class="scroll-bar"><span class="note">Prices checked ${niceDate(ctx.providers.checked)}.</span><button type="button" class="scroll-cue" data-scroll-more aria-label="Scroll the table to see more columns"><span>More columns</span> ${ARROW}</button></div>
  <div class="table-wrap"><div class="table-scroll sticky-first" role="region" aria-label="Rugiet, BlueChew and Hims compared. Scrolls sideways." tabindex="0">
    <table class="vs-table">
      <thead><tr><th scope="col"><span class="vh">Feature</span></th>${v.providers.map((id) => `<th scope="col">${esc(P[id].name)}</th>`).join("")}</tr></thead>
      <tbody>
${v.rows.map(([label, key]) => `        <tr><th scope="row">${esc(label)}</th>${v.providers.map((id) => `<td>${cell(key, id)}</td>`).join("")}</tr>`).join("\n")}
        <tr><th scope="row">Visit</th>${v.providers.map((id) => `<td class="visit"><a class="btn btn-blue" href="${go(id, "table")}" rel="sponsored nofollow">Visit<span class="nm">${esc(P[id].name)}</span></a><span class="tag">Sponsored</span></td>`).join("")}</tr>
      </tbody>
    </table>
  </div></div>
</div>`;

    const picks = v.picks
      .map(([id, h, why], i) => `<article class="card pick">
  <div class="verdict-head"><h3>${esc(h)}</h3><span class="tag">Sponsored</span></div>
  <p>${esc(why)}</p>
  <a class="btn btn-dark" href="${go(id, `pick-${i + 1}`)}" rel="sponsored nofollow">Go to ${esc(P[id].name)} ${ARROW}</a>
</article>`)
      .join("\n");

    const jsonld = [
      {
        "@type": "Article",
        "@id": `${SITE}${path}#article`,
        headline: v.h1,
        description: v.description,
        url: `${SITE}${path}`,
        datePublished: v.updated,
        dateModified: v.updated,
        inLanguage: "en-US",
        author: { "@id": `${SITE}/#org` },
        publisher: { "@id": `${SITE}/#org` },
        image: `${SITE}/og/${v.slug}.png`,
        about: v.providers.map((id) => ({ "@type": "Organization", name: P[id].name, url: P[id].site })),
        isPartOf: { "@id": `${SITE}/#website` },
      },
      crumbsNode(path, [["Compare", "/compare"], [v.h1, path]]),
    ];

    return {
      path,
      updated: v.updated,
      title: v.title,
      description: v.description,
      ogType: "article",
      ogTitle: `${v.h1}: which one fits you?`,
      ogImage: `/og/${v.slug}.png`,
      ogImageAlt: `${v.h1}, compared by Rise Not Fall`,
      jsonld,
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Compared · updated ${niceDate(v.updated)}</span>
    <h1>${esc(v.h1)}</h1>
    <p class="lead">${esc(v.lead)}</p>
    <div class="callout lime short-answer"><p><strong>The short answer</strong></p><ul>${v.short.map(([id, t]) => `<li><strong>${esc(P[id].name)}</strong> ${esc(t)}</li>`).join("")}</ul></div>
    <p class="note">We earn a commission from some services we link to. It never decides our picks. <a href="/how-we-rank">How we rank</a>.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
    <h2>At a glance</h2>
    <div class="verdicts">
${verdictCards}
    </div>
    <p class="disclose">Sponsored: we may earn a commission if you sign up through these buttons. A licensed clinician decides whether any prescription is right for you.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2>Side by side</h2>
${table}
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
${v.sections(P).trim()}
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2>Which should you pick?</h2>
    <div class="grid grid-3">
${picks}
    </div>
    <a class="row-link" href="/quiz/find-your-match#start" style="margin-top:16px"><span><span class="t">Still not sure? Get matched in 1 minute</span><span class="d">Six questions rank all five services we cover by how well they fit you.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
  </div>
</section>
${newsletterForm({ segment: "general", source: path, title: "Prices change. We’ll tell you.", text: "One email when prices or products change at the big ED services, plus straight answers you can actually use. No spam, unsubscribe any time." })}
<section class="section">
  <div class="wrap narrow prose">
    <h2>Questions people ask</h2>
    <div class="qa">
${v.faq.map(([q, a]) => `      <details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
    <h2>How we compared</h2>
    <p>We compared each service on what it sells, FDA status, price, speed, format and extras, using provider pages and published reviews checked on ${niceDate(ctx.providers.checked)}. Prices change often and vary by dose and plan, so the provider sets your final price. See <a href="/compare">all five services side by side</a> or read <a href="/how-we-rank">how we rank</a>.</p>
    ${sourcesList(v.sources)}
    <p class="note">General information, not medical advice. Prescription treatment requires a licensed clinician’s approval. Never combine ED medicines with nitrates or poppers.</p>
  </div>
</section>`,
    };
  });
}
