// /compare (all providers side by side) and /how-we-rank (published method).
import { esc, ARROW, pageNode, crumbsNode, sourcesList, niceDate, range, money, FORMAT_LABEL, fdaBadge, fdaCell, countWord } from "../layout.mjs";
import { VS } from "./vs.mjs";
import { REVIEWS } from "./review.mjs";

const yesNo = (b) => (b ? "Yes" : "No");

export function pages(ctx) {
  const { checked } = ctx.providers;
  const list = [...ctx.providers.providers].sort((a, b) => a.name.localeCompare(b.name));
  const out = [];

  // ---------- /compare ----------
  {
    const path = "/compare";
    const title = "Compare ED services: BlueChew, Hims, Rugiet | Rise Not Fall";
    const description = `${list.length} US online ED services side by side: price per dose and month, formats, daily options, and which products are FDA-approved or compounded.`;
    const formats = (p) => [...new Set(p.products.map((x) => x.format))].map((f) => FORMAT_LABEL[f]).join(", ");
    const yes = (b, label = "Yes") => (b ? `<span class="yes">✓ ${label}</span>` : `<span class="no">No</span>`);
    const rows = list
      .map(
        (p) => `<tr>
  <th scope="row">${esc(p.name)}</th>
  <td class="visit"><a class="btn btn-blue" href="/go/${p.id}?q=compare&amp;p=table" rel="sponsored nofollow">Visit<span class="nm">${esc(p.name)}</span></a><span class="tag">Sponsored</span></td>
  <td><strong>${range(p.perDose)}</strong></td>
  <td><strong>${range(p.monthly)}</strong></td>
  <td>${fdaCell(p)}</td>
  <td><ul class="cell-list">${[...new Set(p.products.map((x) => x.format))].map((f) => `<li>${esc(FORMAT_LABEL[f])}</li>`).join("")}</ul></td>
  <td>${yes(p.products.some((x) => x.dosing.includes("daily")))}</td>
  <td>${yes(p.pe.offered)}</td>
  <td>${p.ongoingCare.level === 2 ? yes(true, "Provider messaging") : "Consult included"}</td>
  <td class="products">${p.products.map((x) => esc(x.name)).join(", ")}</td>
</tr>`,
      )
      .join("\n");
    const cards = list
      .map(
        (p) => `<article class="card" id="${p.id}">
  <div class="match"><div class="top"><h3>${esc(p.name)}</h3><span class="tag">Sponsored</span></div></div>
  <p>${esc(p.summary)}</p>
  <p><strong>Best for:</strong> ${esc(p.bestFor)}</p>
  <h4>Products</h4>
  <ul>${p.products.map((x) => `<li><strong>${esc(x.name)}</strong>: ${esc(x.actives.join(" + "))} · ${esc(FORMAT_LABEL[x.format])} · ${x.dosing.join(" or ")} ${fdaBadge(x.fda)}${x.offLabel ? ` <span class="note">${esc(x.offLabel)}</span>` : ""}</li>`).join("")}</ul>
  <h4>Price</h4>
  <p>Per dose: <strong>${range(p.perDose)}</strong>${p.perDose?.note ? `. ${esc(p.perDose.note)}` : ""}<br>Per month: <strong>${range(p.monthly)}</strong>. ${esc(p.monthly.note)}</p>
  ${p.fastOnset ? `<p><strong>Onset:</strong> ${esc(p.fastOnset)} That’s the provider’s claim, not ours.</p>` : ""}
  <div class="grid grid-2">
    <div><h4>Good</h4><ul>${p.pros.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
    <div><h4>Watch out</h4><ul>${p.cons.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
  </div>
  <a class="btn btn-blue" href="/go/${p.id}?q=compare&amp;p=card" rel="sponsored nofollow">Visit ${esc(p.name)} ${ARROW}</a>
</article>`,
      )
      .join("\n");
    out.push({
      path,
      title,
      description,
      ogTitle: "ED telehealth services compared: prices and FDA status",
      ogImage: "/og/compare.png",
      ogImageAlt: "US ED telehealth services compared side by side",
      jsonld: [
        pageNode({ path, name: "Compare US ED telehealth services", description }),
        crumbsNode(path, [["Compare", path]]),
      ],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Prices checked ${niceDate(checked)}</span>
    <h1>Compare ${list.length} services</h1>
    <p class="lead">Prices, formats and the one thing most comparison sites skip: which products are FDA-approved generics and which are compounded.</p>
    <div class="btns"><a class="btn btn-blue" href="/quiz/find-your-match#start">Rank them for me ${ARROW}</a><a class="btn btn-line" href="/how-we-rank">How we rank</a></div>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
    <h2>Side by side</h2>
    <p class="sub">Listed alphabetically. For a ranking that fits you, take the <a href="/quiz/find-your-match#start">1-minute match quiz</a>. Prices are ranges from provider pages and published reviews; your final price depends on dose and plan, and is set by the provider.</p>
    <div class="table-block" data-table-block>
      <div class="scroll-bar"><span class="note">All prices in US dollars, last checked ${niceDate(checked)}.</span><button type="button" class="scroll-cue" data-scroll-more aria-label="Scroll the table to see more columns"><span>More columns</span> ${ARROW}</button></div>
      <div class="table-wrap">
        <div class="table-scroll sticky-first" role="region" aria-label="Comparison table. Scroll sideways to see all 10 columns." tabindex="0">
          <table>
            <thead><tr><th scope="col">Service</th><th scope="col"><span class="vh">Visit</span></th><th scope="col">Per dose</th><th scope="col">Per month</th><th scope="col">FDA-approved option?</th><th scope="col">Formats</th><th scope="col">Daily option</th><th scope="col">Lasting longer</th><th scope="col">Ongoing care</th><th scope="col">ED products</th></tr></thead>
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
<section class="section">
  <div class="wrap narrow prose">
    <h2>FDA-approved generic vs compounded</h2>
    <p>This is the biggest difference between these services, and it’s easy to miss.</p>
    <ul>
      <li><strong>FDA-approved generics</strong>, such as generic sildenafil and tadalafil tablets, contain the same active ingredient as Viagra or Cialis and meet the same FDA standards. They’re the most studied ED treatments there are, and usually the cheapest per dose.</li>
      <li><strong>Compounded products</strong> are prepared by a pharmacy for each patient. That’s how chewables, under-the-tongue doses and multi-ingredient blends exist. They are not FDA-approved, and the FDA doesn’t check them for safety, effectiveness or quality before they’re sold. Extra ingredients such as apomorphine, oxytocin or PT-141 have far less evidence for ED than sildenafil or tadalafil.</li>
    </ul>
    <p>Compounded isn’t automatically worse, and plenty of men prefer a chew or a faster-feeling blend. But you should choose it knowing what it is. The FDA has warned several telehealth brands, including BlueChew in 2025, about marketing compounded ED products as if they were the same as branded drugs.</p>
    <p>Whatever you pick, a licensed clinician reviews your health and medicines before prescribing. ED tablets must never be combined with nitrates.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
    <h2>Head to head</h2>
    <div class="grid grid-2">
${VS.map((x) => `      <a class="row-link" href="/compare/${x.slug}"><span><span class="t">${esc(x.h1)}</span><span class="d">${esc(x.card || "Price per dose, speed, format and FDA status, with a pick for every type of buyer.")}</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>`).join("\n")}
    </div>
    ${REVIEWS.length ? `<h2 style="margin-top:28px">Full reviews</h2>
    <div class="grid grid-2">
${REVIEWS.slice(0, 8).map((r) => `      <a class="row-link" href="/reviews/${r.provider}"><span><span class="t">${esc(r.h1)}</span><span class="d">${esc(ctx.provider(r.provider).summary)}</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>`).join("\n")}
    </div>
    ${REVIEWS.length > 8 ? `<p><a href="/reviews">All ${REVIEWS.length} reviews</a></p>` : ""}` : ""}
    <h2 style="margin-top:28px">What it costs</h2>
    <div class="grid grid-2">
      <a class="row-link" href="/cost"><span><span class="t">ED medication cost calculator</span><span class="d">Monthly cost at your usage, pharmacy vs online, cheapest first.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
      <a class="row-link" href="/cost/viagra"><span><span class="t">How much does Viagra cost?</span><span class="d">Brand Viagra vs generic sildenafil, a tablet and a month.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
      <a class="row-link" href="/cost/cialis"><span><span class="t">How much does Cialis cost?</span><span class="d">As-needed and daily Cialis, and what the generic saves.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
      <a class="row-link" href="/cost/tadalafil"><span><span class="t">How much does tadalafil cost?</span><span class="d">Generic Cialis prices, discount vs full cash price.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2>Each service in detail</h2>
    <div class="grid grid-2">
${cards}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    ${sourcesList([
      { title: "FDA: Compounded drugs and why they aren’t FDA-approved", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
      { title: "FDA: Generic drug facts", url: "https://www.fda.gov/drugs/generic-drugs/generic-drug-facts" },
      ...list.flatMap((p) => p.sources),
    ])}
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
      ["Format", "The product is the format you picked (tablet, chewable, or dissolves in the mouth: under the tongue or melts on it)", pts(w.format)],
      ["FDA-approved only", "The product is FDA-approved (a generic or the brand)", pts(w.fdaMatch)],
      ["FDA-approved only", "The product is compounded", pts(w.fdaMiss)],
      ["Not sure about FDA status", "The product is FDA-approved (a generic or the brand)", pts(w.fdaUnsure)],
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
