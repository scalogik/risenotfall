// /compare (all providers side by side) and /how-we-rank (published method).
import { esc, ARROW, pageNode, crumbsNode, sourcesList, niceDate, range, money, FORMAT_LABEL, fdaBadge, countWord, cap, SITE } from "../layout.mjs";
import { VS } from "./vs.mjs";


export function pages(ctx) {
  const { checked } = ctx.providers;
  const list = [...ctx.providers.providers].sort((a, b) => a.name.localeCompare(b.name));
  const out = [];

  // ---------- /compare (SEO pillar page) ----------
  {
    const path = "/compare";
    const updated = "2026-12-16";
    const n = list.length;
    const N = countWord(n);
    const title = "Online ED Treatment Compared (2026) | Rise Not Fall";
    const description = `${cap(N)} US online ED services compared: price per dose and month, FDA-approved generics vs compounded, chewables, daily options and lasting-longer extras.`;
    const P = Object.fromEntries(list.map((p) => [p.id, p]));
    const go = (id, place) => `/go/${id}?q=compare&amp;p=${place}`;
    const yes = (b, label = "Yes") => (b ? `<span class="yes">✓ ${label}</span>` : `<span class="no">No</span>`);
    const hasDaily = (p) => p.products.some((x) => x.use !== "pe" && x.dosing.includes("daily"));
    const edProducts = (p) => p.products.filter((x) => x.use !== "pe");
    const care = (p) => (p.ongoingCare.level === 2 ? yes(true, "Provider messaging") : p.consultFee ? `${money(p.consultFee)} consult fee` : "Consult included");

    // Numbers for the hero tiles, all computed from providers.json.
    const allDoses = list.flatMap((p) => edProducts(p).map((x) => x.perDose?.low).filter((v) => v != null));
    const cheapest = Math.min(...allDoses);
    const nFda = list.filter((p) => p.fdaGeneric).length;
    const nComp = list.filter((p) => p.products.some((x) => x.fda === "compounded")).length;
    const nPe = list.filter((p) => p.pe.offered).length;
    const nDaily = list.filter(hasDaily).length;

    // Price per dose chart, cheapest first, on a scale that fits the dearest product.
    const priced = list.filter((p) => p.perDose), unpriced = list.filter((p) => !p.perDose);
    const byPrice = [...priced.sort((a, b) => a.perDose.low - b.perDose.low || a.name.localeCompare(b.name)), ...unpriced];
    const top = Math.ceil(Math.max(...priced.map((p) => p.perDose.high ?? p.perDose.low)) / 10) * 10;
    const ticks = Array.from({ length: top / 10 + 1 }, (_, i) => `$${i * 10}`);
    const priceChart = `<div class="price-bars wide" role="img" aria-label="Price per dose by service: ${byPrice.map((p) => `${p.name} ${p.perDose ? range(p.perDose) : "not published"}`).join(", ")}">
${byPrice
  .map((p) => {
    const r = p.perDose;
    if (!r) return `  <div class="bar-row"><span class="bar-name">${esc(p.name)}</span><span class="bar-track none"></span><span class="bar-val">Not published</span></div>`;
    const hi = r.high ?? r.low;
    const left = (r.low / top) * 100, width = ((hi - r.low) / top) * 100;
    return `  <div class="bar-row"><span class="bar-name">${esc(p.name)}</span><span class="bar-track"><span class="bar-fill${p.fdaGeneric ? "" : " comp"}" style="left:${left.toFixed(1)}%;width:${Math.max(width, 2.5).toFixed(1)}%"></span></span><span class="bar-val">${range(r)}</span></div>`;
  })
  .join("\n")}
  <div class="bar-axis" aria-hidden="true">${ticks.map((t) => `<span>${t}</span>`).join("")}</div>
  <p class="bar-key" aria-hidden="true"><span class="k-fda"></span> Sells FDA-approved generic tablets <span class="k-comp"></span> Compounded products only</p>
</div>`;

    // What each service sells: FDA-approved generic vs compounded products, as a stacked bar.
    const mix = list
      .map((p) => {
        const eds = edProducts(p), f = eds.filter((x) => x.fda === "fda-generic").length, c = eds.length - f;
        return `  <li><span class="mix-name">${esc(p.name)}</span><span class="mix-bar">${f ? `<span class="mix-fda" style="flex:${f}">${f} FDA-approved</span>` : ""}${c ? `<span class="mix-comp" style="flex:${c}">${c} compounded</span>` : ""}</span></li>`;
      })
      .join("\n");

    // Best-for picks. Each is chosen on a fact in providers.json, never on commission.
    const PICKS = [
      ["rex-md", "Cheapest generic tablets", (p) => `FDA-approved generic sildenafil and tadalafil tablets at ${range(p.perDose)} a dose. ${p.perDose.note}`],
      ["hims", "Best for daily tadalafil", (p) => `Daily generic tadalafil works out under $2 a day, plus ongoing messaging with a provider. ${p.monthly.note}`],
      ["bluechew", "Best chewable", (p) => `${p.summary} ${range(p.perDose)} a dose.`],
      ["rugiet", "Fastest (provider’s claim)", (p) => `${p.fastOnset} It’s compounded and costs ${range(p.perDose)} a dose.`],
      ["ro", "Best ongoing support", (p) => `${p.ongoingCare.note} FDA-approved generics from about $4 a dose, plus compounded Ro Sparks.`],
      ["lemonaid", "No membership", (p) => `${p.ongoingCare.note} Generic sildenafil from ${money(p.perDose.low)} a pill at 20 mg.`],
    ].filter(([id]) => P[id]);
    const picks = PICKS.map(([id, h, why], i) => {
      const p = P[id];
      return `<article class="card pick">
  <div class="verdict-head"><span class="verdict-tag">${esc(h)}</span><span class="tag">Sponsored</span></div>
  <h3>${esc(p.name)}</h3>
  <p>${esc(why(p))}</p>
  <a class="btn btn-dark" href="${go(id, `pick-${i + 1}`)}" rel="sponsored nofollow">Go to ${esc(p.name)} ${ARROW}</a>
</article>`;
    }).join("\n");

    const rows = list
      .map(
        (p) => `<tr>
  <th scope="row"><a href="#${p.id}">${esc(p.name)}</a></th>
  <td class="visit"><a class="btn btn-blue" href="${go(p.id, "table")}" rel="sponsored nofollow">Visit<span class="nm">${esc(p.name)}</span></a><span class="tag">Sponsored</span></td>
  <td><strong>${range(p.perDose)}</strong></td>
  <td><strong>${range(p.monthly)}</strong></td>
  <td>${p.fdaGeneric ? `<span class="badge fda">Yes, generic tablets</span>` : `<span class="badge comp">Compounded only</span>`}</td>
  <td><ul class="cell-list">${[...new Set(edProducts(p).map((x) => x.format))].map((f) => `<li>${esc(FORMAT_LABEL[f])}</li>`).join("")}</ul></td>
  <td>${yes(hasDaily(p))}</td>
  <td>${yes(p.pe.offered)}</td>
  <td>${care(p)}</td>
  <td class="products">${edProducts(p).map((x) => esc(x.name)).join(", ")}</td>
</tr>`,
      )
      .join("\n");

    const cards = list
      .map(
        (p) => `<article class="card" id="${p.id}">
  <div class="match"><div class="top"><h3>${esc(p.name)}</h3><span class="tag">Sponsored</span></div></div>
  <p>${esc(p.summary)}</p>
  <ul class="facts"><li><span>Per dose</span><strong>${range(p.perDose)}</strong></li><li><span>Per month</span><strong>${range(p.monthly)}</strong></li><li><span>FDA-approved generic</span><strong>${p.fdaGeneric ? "Yes" : "No"}</strong></li></ul>
  <p><strong>Best for:</strong> ${esc(p.bestFor)}</p>
  <h4>Products</h4>
  <ul>${p.products.map((x) => `<li><strong>${esc(x.name)}</strong>: ${esc(x.actives.join(" + "))} · ${esc(FORMAT_LABEL[x.format])} · ${x.dosing.join(" or ")} ${fdaBadge(x.fda)}${x.offLabel ? ` <span class="note">${esc(x.offLabel)}</span>` : ""}</li>`).join("")}</ul>
  <h4>Price</h4>
  <p>Per dose: <strong>${range(p.perDose)}</strong>${p.perDose?.note ? `. ${esc(p.perDose.note)}` : ""}<br>Per month: <strong>${range(p.monthly)}</strong>. ${esc(p.monthly.note)}</p>
  <p><strong>Care:</strong> ${esc(p.ongoingCare.note)}${p.pe.offered ? ` <strong>Lasting longer:</strong> ${esc(p.pe.note)}` : ""}</p>
  ${p.fastOnset ? `<p><strong>Onset:</strong> ${esc(p.fastOnset)} That’s the provider’s claim, not ours.</p>` : ""}
  <div class="grid grid-2">
    <div><h4>Good</h4><ul>${p.pros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div><h4>Watch out</h4><ul>${p.cons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
  </div>
  <a class="btn btn-blue" href="${go(p.id, "card")}" rel="sponsored nofollow">Visit ${esc(p.name)} ${ARROW}</a>
</article>`,
      )
      .join("\n");

    const generics = list.filter((p) => p.fdaGeneric).map((p) => p.name);
    const compOnly = list.filter((p) => !p.fdaGeneric).map((p) => p.name);
    const and = (a) => (a.length < 2 ? a.join("") : `${a.slice(0, -1).join(", ")} and ${a[a.length - 1]}`);

    const FAQ = [
      ["Is it legal to get ED medication online in the US?", `Yes. Every service on this page has you fill in a health questionnaire that a licensed US clinician reviews before anything is prescribed, which is the same prescription requirement as a doctor’s office. If the clinician decides a medicine isn’t safe for you, you don’t get it.`],
      ["Which online ED service is cheapest?", `For FDA-approved generic tablets, ${and(["Rex MD", "Lemonaid", "Ro"].filter((x) => list.some((p) => p.name === x)))} advertise prices from about $2–$4 a dose, though the lowest prices are for low strengths and usual doses cost more. Lemonaid also charges a one-time $25 consultation. Compounded chewables and blends usually cost more per dose.`],
      ["Are chewable and dissolving ED medicines FDA-approved?", `The chewables, gummies and under-the-tongue products sold by these services are compounded, which means a pharmacy prepares them and the FDA hasn’t reviewed them for safety, effectiveness or quality. The FDA-approved options here are standard generic sildenafil and tadalafil tablets (and the brand-name versions).`],
      ["Does insurance cover online ED treatment?", `These services are cash-pay, and Ro and MangoRx say they don’t accept insurance. If your health plan covers ED medicine, getting a prescription filled at your own pharmacy can cost less.`],
      ["Which ED medicine works fastest?", `Harvard Health lists avanafil at about 15 to 30 minutes, sildenafil and vardenafil at 30 to 60 minutes, and tadalafil at 30 to 45 minutes. Tadalafil lasts the longest, up to 24 to 36 hours. Faster times quoted for under-the-tongue blends are the providers’ own claims.`],
      ["Sildenafil or tadalafil: which should I ask for?", `Sildenafil (Viagra’s ingredient) is cheap, well studied and lasts about 4 to 5 hours, so it suits planned sex. Tadalafil (Cialis’s ingredient) lasts up to 36 hours, isn’t slowed by food and comes as a low daily dose, so it suits spontaneity. The clinician decides what’s right for you.`],
      ["Can I take ED medicine with nitrates?", `No. ED medicines must never be combined with nitrate medicines or poppers, because together they can cause a dangerous drop in blood pressure. Every service asks about your medicines for this reason.`],
    ];

    out.push({
      path,
      updated,
      title,
      description,
      ogTitle: `Online ED treatment compared: ${n} services, prices and FDA status`,
      ogImage: "/og/compare.png",
      ogImageAlt: `${cap(N)} US online ED treatment services compared side by side`,
      jsonld: [
        pageNode({
          path,
          name: `Online ED treatment compared: ${n} US services`,
          description,
          extra: { dateModified: updated, mainEntity: { "@id": `${SITE}${path}#services` } },
        }),
        {
          "@type": "ItemList",
          "@id": `${SITE}${path}#services`,
          name: "US online ED treatment services compared",
          numberOfItems: n,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: list.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, url: `${SITE}${path}#${p.id}` })),
        },
        {
          "@type": "FAQPage",
          "@id": `${SITE}${path}#faq`,
          mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
        },
        crumbsNode(path, [["Compare", path]]),
      ],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Updated ${niceDate(updated)} · prices checked ${niceDate(checked)}</span>
    <h1>Online ED treatment compared: ${n} services</h1>
    <p class="lead">Every major US online ED service side by side: what they sell, what it really costs per dose, and the one thing most comparison sites skip, which products are FDA-approved generics and which are compounded.</p>
    <ul class="stats light hero-stats" aria-label="This comparison in numbers">
      <li><span class="k">Services compared</span><span class="v">${n}</span></li>
      <li><span class="k">Lowest price per dose</span><span class="v">${money(cheapest)}</span></li>
      <li><span class="k">Sell FDA-approved generics</span><span class="v">${nFda} of ${n}</span></li>
      <li><span class="k">Sell compounded products</span><span class="v">${nComp} of ${n}</span></li>
      <li><span class="k">Offer a daily option</span><span class="v">${nDaily} of ${n}</span></li>
      <li><span class="k">Help with lasting longer</span><span class="v">${nPe} of ${n}</span></li>
    </ul>
    <div class="btns"><a class="btn btn-blue" href="/quiz/find-your-match#start">Rank them for me ${ARROW}</a><a class="btn btn-line" href="#table">Jump to the table</a></div>
    <p class="note">We earn a commission from some services we link to. It never decides what we say or the order we show. <a href="/how-we-rank">How we rank</a>.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
    <nav class="toc" aria-label="On this page">
      <p class="toc-h">On this page</p>
      <ol>
        <li><a href="#picks">Best for each need</a></li>
        <li><a href="#prices">Price per dose</a></li>
        <li><a href="#table">Full comparison table</a></li>
        <li><a href="#fda">FDA-approved vs compounded</a></li>
        <li><a href="#medicines">The medicines</a></li>
        <li><a href="#how-it-works">How online ED treatment works</a></li>
        <li><a href="#costs">Costs to watch for</a></li>
        <li><a href="#services">Every service in detail</a></li>
        <li><a href="#head-to-head">Head to head</a></li>
        <li><a href="#faq">Questions</a></li>
      </ol>
    </nav>
  </div>
</section>
<section class="section-tight" id="picks">
  <div class="wrap">
    <h2>Best for each need</h2>
    <p class="sub">Picked on one fact each: price, format, speed or support. If you want a ranking built around all your answers, the <a href="/quiz/find-your-match#start">1-minute match quiz</a> scores every service.</p>
    <div class="grid grid-3">
${picks}
    </div>
    <p class="disclose">Sponsored: we may earn a commission if you sign up through these buttons. It never changes which services we pick. A licensed clinician decides whether any prescription is right for you.</p>
  </div>
</section>
<section class="section" id="prices">
  <div class="wrap narrow prose">
    <h2>Price per dose, cheapest first</h2>
    <p>The range runs from the cheapest product a service sells to the dearest. Low prices are usually for the lowest strength, so expect to pay toward the middle of the range for a usual dose. Services that only publish monthly prices are listed last.</p>
${priceChart}
    <h3>What each service sells</h3>
    <p>How many of each service’s ED products are FDA-approved generics and how many are compounded.</p>
    <ul class="mix" aria-label="FDA-approved and compounded products by service">
${mix}
    </ul>
  </div>
</section>
<section class="section-tight" id="table">
  <div class="wrap">
    <h2>Full comparison table</h2>
    <p class="sub">Listed alphabetically. Prices are ranges from provider pages and published reviews. Your final price depends on dose and plan, and the provider sets it.</p>
    <div class="table-block" data-table-block>
      <div class="scroll-bar"><span class="note">All prices in US dollars, last checked ${niceDate(checked)}.</span><button type="button" class="scroll-cue" data-scroll-more aria-label="Scroll the table to see more columns"><span>More columns</span> ${ARROW}</button></div>
      <div class="table-wrap">
        <div class="table-scroll sticky-first" role="region" aria-label="Comparison table. Scroll sideways to see all 10 columns." tabindex="0">
          <table>
            <thead><tr><th scope="col">Service</th><th scope="col"><span class="vh">Visit</span></th><th scope="col">Per dose</th><th scope="col">Per month</th><th scope="col">FDA-approved generic?</th><th scope="col">Formats</th><th scope="col">Daily option</th><th scope="col">Lasting longer</th><th scope="col">Care</th><th scope="col">ED products</th></tr></thead>
            <tbody>
${rows}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <p class="disclose">Sponsored: we may earn a commission if you sign up through these links. It never changes how we describe or rank a service. See our <a href="/affiliate-disclosure">affiliate disclosure</a>.</p>
  </div>
</section>
<section class="section" id="fda">
  <div class="wrap">
    <h2>FDA-approved generic vs compounded</h2>
    <p class="sub">The biggest difference between these services, and the easiest one to miss.</p>
    <div class="grid grid-2">
      <article class="card side fda-side">
        <span class="badge fda">FDA-approved generic</span>
        <h3>Standard tablets</h3>
        <ul>
          <li>Same active ingredient as Viagra or Cialis, made to the same FDA standards.</li>
          <li>The most studied ED treatments there are.</li>
          <li>Usually the cheapest per dose.</li>
        </ul>
        <p><strong>Sold by:</strong> ${esc(and(generics))}.</p>
      </article>
      <article class="card side comp-side">
        <span class="badge comp">Compounded · not FDA-approved</span>
        <h3>Chewables, dissolving doses and blends</h3>
        <ul>
          <li>Prepared by a pharmacy for each patient, which is how chews, gummies and multi-ingredient doses exist.</li>
          <li>The FDA doesn’t check them for safety, effectiveness or quality before they’re sold.</li>
          <li>Extras such as apomorphine, oxytocin, L-arginine or PT-141 have far less evidence for ED than sildenafil or tadalafil.</li>
        </ul>
        <p><strong>Compounded only:</strong> ${esc(and(compOnly))}. Ro and Hims sell both kinds.</p>
      </article>
    </div>
    <div class="wrap narrow prose" style="padding:0;margin-top:20px">
      <p>Compounded isn’t automatically worse, and plenty of men prefer a chew or a faster-feeling blend. But you should choose it knowing what it is. The FDA has warned several telehealth brands, including BlueChew in 2025, about marketing compounded ED products as if they were the same as branded drugs.</p>
    </div>
  </div>
</section>
<section class="section" id="medicines">
  <div class="wrap narrow prose">
    <h2>The medicines behind every service</h2>
    <p>Whatever the brand on the box, almost every product here is built on one of four FDA-approved medicines. They all improve blood flow to the penis, and you still need to be aroused for them to work.</p>
  </div>
  <div class="wrap narrow">
    <div class="table-block" data-table-block>
      <div class="scroll-bar"><span class="note">Typical times. Yours can differ.</span><button type="button" class="scroll-cue" data-scroll-more aria-label="Scroll the table to see more columns"><span>More columns</span> ${ARROW}</button></div>
      <div class="table-wrap"><div class="table-scroll sticky-first" role="region" aria-label="ED medicines compared. Scrolls sideways." tabindex="0">
        <table style="min-width:620px">
          <thead><tr><th scope="col">Medicine</th><th scope="col">Brand name</th><th scope="col">Starts working</th><th scope="col">Lasts</th><th scope="col">Daily dose?</th><th scope="col">Food</th></tr></thead>
          <tbody>
            <tr><th scope="row">Sildenafil</th><td>Viagra</td><td>30–60 min</td><td>4–5 hours</td><td>No</td><td>A fatty meal can delay it</td></tr>
            <tr><th scope="row">Tadalafil</th><td>Cialis</td><td>30–45 min</td><td>24–36 hours</td><td><span class="yes">✓ 2.5 or 5 mg</span></td><td>Food doesn’t affect it</td></tr>
            <tr><th scope="row">Vardenafil</th><td>Levitra</td><td>30–60 min</td><td>4–5 hours</td><td>No</td><td>A fatty meal can delay it</td></tr>
            <tr><th scope="row">Avanafil</th><td>Stendra</td><td>15–30 min</td><td>6–12 hours</td><td>No</td><td>Ask your clinician</td></tr>
          </tbody>
        </table>
      </div></div>
    </div>
  </div>
  <div class="wrap narrow prose" style="margin-top:20px">
    <p>Doctors often start with sildenafil because it has been around longest and its side effects and interactions are well known. Tadalafil suits men who want a long window or a daily routine. Most compounded products combine sildenafil and tadalafil, sometimes with extra ingredients. Common side effects of all four include headache, flushing and a stuffy nose.</p>
    <p>Want the details on one decision? Read <a href="/compare/bluechew-vs-hims">BlueChew vs Hims</a> for chewable vs generic tablets.</p>
  </div>
</section>
<section class="section" id="how-it-works">
  <div class="wrap narrow prose">
    <h2>How online ED treatment works</h2>
    <ol class="steps">
      <li><strong>Answer a health questionnaire</strong> about your symptoms, health conditions and medicines. It takes about 5–10 minutes.</li>
      <li><strong>A licensed clinician reviews it</strong>, usually within a day. Some states or situations need a short video or phone call.</li>
      <li><strong>If it’s safe for you, they prescribe</strong> a medicine and dose. You can say what you prefer (price, format, daily or as needed), and the clinician decides.</li>
      <li><strong>Your medicine ships in plain packaging</strong>, usually on a monthly plan you can pause, change or cancel.</li>
    </ol>
  </div>
</section>
<section class="section-tight" id="costs">
  <div class="wrap narrow prose">
    <h2>Costs to watch for</h2>
    <ul class="checks">
      <li><strong>Strength.</strong> The headline price is often for the lowest strength (such as 20 mg sildenafil). Usual doses can cost two to three times more.</li>
      <li><strong>Dose minimums.</strong> Some monthly plans make you buy a set number of doses, so check the monthly total, not just the price per dose.</li>
      <li><strong>Consultation fees.</strong> Most services include the online visit; Lemonaid charges a one-time $25.</li>
      <li><strong>Auto-refills.</strong> Most plans renew automatically. Know how to pause or cancel before you start.</li>
      <li><strong>Insurance.</strong> These services are cash-pay. If your plan covers ED medicine, a prescription filled at your own pharmacy can cost less.</li>
    </ul>
  </div>
</section>
<section class="section" id="services">
  <div class="wrap">
    <h2>Every service in detail</h2>
    <p class="sub">Alphabetical. Tap a name in the table to jump here.</p>
    <div class="grid grid-2">
${cards}
    </div>
  </div>
</section>
<section class="section-tight" id="head-to-head">
  <div class="wrap">
    <h2>Head to head</h2>
    <p class="sub">Two or three services compared in depth, with a pick for every type of buyer.</p>
    <div class="grid grid-2">
${VS.map((x) => `      <a class="row-link" href="/compare/${x.slug}"><span><span class="t">${esc(x.h1)}</span><span class="d">${esc(x.card || "Price per dose, speed, format and FDA status, with a pick for every type of buyer.")}</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>`).join("\n")}
    </div>
    <p class="note" style="margin-top:12px">More comparisons are added regularly. See <a href="/posts">all posts</a>.</p>
  </div>
</section>
<section class="section" id="faq">
  <div class="wrap narrow prose">
    <h2>Questions people ask</h2>
    <div class="qa">
${FAQ.map(([q, a]) => `      <details><summary>${esc(q)}</summary><div class="ans"><p>${esc(a)}</p></div></details>`).join("\n")}
    </div>
    <h2>How we compared</h2>
    <p>We compared each service on what it sells, FDA status, price per dose and per month, formats, daily and lasting-longer options, and the care included. Facts come from each provider’s own pages and from published reviews that show when they checked, last checked ${niceDate(checked)}. Prices change often and vary by dose and plan, so the provider sets your final price. Spotted something out of date? <a href="/contact">Tell us</a>.</p>
    ${sourcesList([
      { title: "FDA: Compounded drugs and why they aren’t FDA-approved", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { title: "FDA: Generic drug facts", url: "https://www.fda.gov/drugs/generic-drugs/generic-drug-facts" },
      { title: "FDA warning letter to BlueChew (Sep 2025)", url: "https://www.fda.gov/inspections-compliance-enforcement-and-criminal-investigations/warning-letters/dermacare-llc-dba-bluechew-716698-09092025" },
      { title: "Harvard Health: Choosing erectile dysfunction drugs", url: "https://www.health.harvard.edu/mens-health/choosing-erectile-dysfunction-drugs" },
      { title: "Canadian Family Physician: Comparison of PDE5 inhibitors (food, onset, duration)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2939118/" },
      ...list.flatMap((p) => p.sources),
    ])}
    <p class="note">General information, not medical advice. Prescription treatment requires a licensed clinician’s approval. Never combine ED medicines with nitrates or poppers. Get urgent care for chest pain or an erection that lasts more than 4 hours.</p>
  </div>
</section>`,
    });
  }

  // ---------- /how-we-rank ----------
  {
    const path = "/how-we-rank";
    const title = "How we rank ED services and how we earn | Rise Not Fall";
    const description = "The exact points our match quiz uses, where our prices come from, how we earn from affiliate links, and why commission never changes the order.";
    const w = ctx.quizzes["find-your-match"].scoring;
    const pts = (n) => (n > 0 ? `+${n}` : `−${Math.abs(n)}`);
    const table = [
      ["As needed or daily", "The product comes in the way you want to take it", pts(w.dosing)],
      ["Format", "The product is the format you picked (tablet, chewable, under the tongue)", pts(w.format)],
      ["FDA-approved generic only", "The product is an FDA-approved generic", pts(w.fdaMatch)],
      ["FDA-approved generic only", "The product is compounded", pts(w.fdaMiss)],
      ["Not sure about FDA status", "The product is an FDA-approved generic", pts(w.fdaUnsure)],
      ["Budget under $40 or $40–$100", "Plans start within your budget", pts(w.budgetFit)],
      ["Budget under $40 or $40–$100", "Plans start above your budget", pts(w.budgetMiss)],
      ["Lowest price matters most", `Lowest price per dose is ${money(w.cheapDose)} or less (or ${money(w.midDose)} or less)`, `${pts(w.price)} (${pts(w.priceMid)})`],
      ["Fastest onset matters most", "The provider claims a fast-acting product", pts(w.speed)],
      ["Ongoing doctor chat matters most", "Ongoing provider messaging (or a consult only)", `${pts(w.care)} (${pts(w.careSome)})`],
      ["Strongest option matters most", "The product combines several active ingredients", pts(w.strength)],
      ["Also want help lasting longer", "The service offers a lasting-longer option", pts(w.pe)],
    ]
      .map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td><strong>${c}</strong></td></tr>`)
      .join("\n");
    out.push({
      path,
      title,
      description,
      jsonld: [pageNode({ path, name: "How we rank", description, about: false }), crumbsNode(path, [["How we rank", path]])],
      body: `
<section class="hero">
  <div class="wrap narrow">
    <span class="sticker">Trust</span>
    <h1>How we rank</h1>
    <p class="lead">Fit first. Commission never. Here’s exactly how our recommendations are made and how this site makes money.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap narrow prose">
    <h2>The rules</h2>
    <ol class="steps">
      <li><strong>Your fit decides the order.</strong> Rankings come only from your answers and the facts in our provider data.</li>
      <li><strong>Commission never changes the order.</strong> The scoring doesn’t know which services pay us or how much.</li>
      <li><strong>Every affiliate link is labeled Sponsored</strong>, and every set of offers carries a disclosure.</li>
      <li><strong>Compounded products are always labeled compounded.</strong> We never call them generic Viagra or Cialis, FDA-approved or “the same as” a brand.</li>
      <li><strong>Prices are ranges with a date.</strong> They come from provider pages and published reviews, last checked ${niceDate(checked)}. The provider sets your final price.</li>
    </ol>
    <h2>The match quiz points table</h2>
    <p>For each service, every product gets points from your answers. The service’s score is its best-fitting product. Ties go to the lower price per dose, then alphabetical order. We show the top three. The same rules run in your browser when you take the <a href="/quiz/find-your-match#start">match quiz</a>.</p>
  </div>
  <div class="wrap narrow">
    <div class="table-block" data-table-block>
    <div class="scroll-bar"><span class="note">Points per product.</span><button type="button" class="scroll-cue" data-scroll-more aria-label="Scroll the table to see more columns"><span>More columns</span> ${ARROW}</button></div>
    <div class="table-wrap">
    <div class="table-scroll" role="region" aria-label="Points table. Scroll sideways to see all columns." tabindex="0">
      <table style="min-width:560px">
        <thead><tr><th scope="col">Your answer</th><th scope="col">When</th><th scope="col">Points</th></tr></thead>
        <tbody>
${table}
        </tbody>
      </table>
    </div>
    </div>
    </div>
  </div>
  <div class="wrap narrow prose" style="margin-top:28px">
    <h2>The “Physical or mental?” results</h2>
    <p>Each result page shows two or three services picked for that profile. For example, men whose answers point to nerves see low-cost as-needed options, and men whose answers point to a physical cause see services with FDA-approved generics and a daily option. These picks are editorial and follow the same rule: fit first, never commission.</p>
    <h2>How we earn</h2>
    <p>Some of the services we cover pay us a commission when someone signs up through our links. That pays for the site, and it costs you nothing extra. We don’t accept payment to be included, to rank higher or to be described more kindly.</p>
    <p>To know which pages and quizzes are useful, our links pass a few labels to the affiliate network: the social channel you came from, which quiz or page you were on, a short code for the result, where the button sat, and a random click number. They never include your answers, your name, your email or anything else that identifies you. More in our <a href="/privacy">privacy policy</a>.</p>
    <h2>What we don’t do</h2>
    <ul>
      <li>No “doctor-reviewed” badges. We don’t have a medical reviewer yet, so we don’t claim one. Our health content is written from public guidance (NIH, the American Urological Association, the FDA and peer-reviewed studies), and we list sources on every page.</li>
      <li>No star ratings or made-up scores.</li>
      <li>No pop-ups before your result, and no email required to see it.</li>
    </ul>
    <p>Spotted an error or an out-of-date price? <a href="/contact">Tell us</a> and we’ll fix it.</p>
  </div>
</section>`,
    });
  }
  return out;
}
