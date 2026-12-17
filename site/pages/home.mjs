// Homepage: the link hub for social bios (design C).
import { ARROW, siteNode, pageNode } from "../layout.mjs";
import { newsletterForm } from "../newsletter.mjs";

export function pages(ctx) {
  const n = ctx.providers.providers.length;
  const title = "ED quizzes, answers and honest comparisons | Rise Not Fall";
  const description = "Judgment-free help for erectile dysfunction: 2-minute quizzes, straight answers and an honest comparison of US telehealth services like BlueChew and Hims.";
  return [
    {
      path: "/",
      title,
      description,
      ogTitle: "Rise Not Fall: let’s talk about it",
      ogDescription: "Quick quizzes, straight answers and an honest look at the ED telehealth services men actually use.",
      ogImageAlt: "Rise Not Fall: let’s talk about it",
      // Google Search Console ownership check (keep while the property is verified this way).
      head: `<meta name="google-site-verification" content="e3DHySZQenU_59KyfcU0mdXHd03TbwZ9CpPv29L6Ojk">\n`,
      jsonld: [siteNode(), pageNode({ path: "/", name: "Rise Not Fall", description })],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">No shame. Just answers.</span>
    <h1>Let’s talk about <span style="color:var(--blue)">it.</span></h1>
    <p class="lead">Quick quizzes, straight answers and an honest look at the US telehealth services men actually use for erectile dysfunction (ED).</p>
  </div>
</section>
<section class="section-tight" id="quizzes">
  <div class="wrap">
    <h2 class="vh">Quizzes</h2>
    <div class="grid grid-2">
      <a class="card-link c-blue" href="/quiz/physical-or-mental#start"><span class="kicker">Quiz 01 · 2 min</span><span class="title">Physical or mental?</span><span class="desc">Find out what’s really going on, and what to do about it.</span><span class="go" style="color:var(--ink)">${ARROW}</span></a>
      <a class="card-link c-dark" href="/quiz/performance#start"><span class="kicker">Quiz 02 · 90 sec</span><span class="title">Your performance profile</span><span class="desc">Stamina, confidence and what actually works.</span><span class="go" style="color:var(--ink)">${ARROW}</span></a>
      <a class="card-link c-lime" href="/quiz/performance-anxiety#start"><span class="kicker">Quiz 03 · 3 min</span><span class="title">Beat the nerves</span><span class="desc">Performance anxiety, decoded, with techniques that work.</span><span class="go" style="color:var(--lime)">${ARROW}</span></a>
      <a class="card-link c-white" href="/quiz/find-your-match#start"><span class="kicker">Quiz 04 · 1 min</span><span class="title">Which service fits me?</span><span class="desc">${n} US services ranked by fit, not by who pays most.</span><span class="go" style="color:#fff">${ARROW}</span></a>
    </div>
    <a class="row-link" href="/compare" style="margin-top:14px"><span><span class="t">Compare ${n} services</span><span class="d">Prices, formats and FDA status, side by side.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
    <a class="row-link" href="/cost" style="margin-top:10px"><span><span class="t">ED medication cost calculator</span><span class="d">What Viagra, Cialis and their generics cost a month at your usage.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
  </div>
</section>
<section class="section">
  <div class="wrap narrow">
    <h2>Real questions</h2>
    <div class="qa">
      <details>
        <summary>Is ED normal at 25?</summary>
        <div class="ans">
          <p>It’s more common in young men than most people think. In one clinic study, about 1 in 4 men seeking help for new ED were 40 or younger. In younger men it’s often tied to anxiety, stress or confidence, which are very fixable. If it keeps happening, it’s still worth getting checked.</p>
          <p><a href="/quiz/physical-or-mental#start">Take the Physical or mental? quiz</a></p>
        </div>
      </details>
      <details>
        <summary>Is it in my head?</summary>
        <div class="ans">
          <p>Some clues point that way: it works fine on your own or in the morning, it started suddenly, or it only happens in certain situations, like with a new partner. Gradual changes, problems every time and health issues such as diabetes or high blood pressure point to your body. Often it’s a bit of both.</p>
          <p><a href="/quiz/physical-or-mental#start">Check your signs in 2 minutes</a></p>
        </div>
      </details>
      <details>
        <summary>Can ED be a sign of something serious?</summary>
        <div class="ans">
          <p>Sometimes. The American Urological Association advises that ED can be an early warning sign of heart disease, and it’s linked to diabetes and high blood pressure. That’s why a routine check-up is a smart move if it’s happening regularly, even if you also start treatment online.</p>
        </div>
      </details>
      <details>
        <summary>How common is ED?</summary>
        <div class="ans">
          <p>Very. Between 30 and 50 million men in the US have it, according to the National Institutes of Health. About 40% of men are affected at 40 and 70% by 70, but it isn’t a routine part of aging, and it’s usually treatable.</p>
        </div>
      </details>
      <details>
        <summary>Are online ED services legit?</summary>
        <div class="ans">
          <p>The services we cover use US-licensed clinicians who prescribe after an online consultation. The catch: many of their products are <strong>compounded</strong>, which means a pharmacy mixes them and they aren’t FDA-approved. Others sell FDA-approved generic tablets. Neither is a scam, but you should know which you’re buying.</p>
          <p><a href="/compare">See which is which</a></p>
        </div>
      </details>
    </div>
    <p class="note">Sources: <a href="https://www.niddk.nih.gov/health-information/urologic-diseases/erectile-dysfunction/definition-facts" target="_blank" rel="noopener">NIH (NIDDK)</a>, <a href="https://pubmed.ncbi.nlm.nih.gov/29746858/" target="_blank" rel="noopener">AUA guideline</a>, <a href="https://www.eurekalert.org/news-releases/757639" target="_blank" rel="noopener">Capogrosso et al. 2013</a>.</p>
  </div>
</section>
<section class="section">
  <div class="wrap">
    <h2>How we work</h2>
    <div class="grid grid-3">
      <div class="card"><h3>Fit first, commission never</h3><p>Rankings come from your answers. Who pays us doesn’t change the order. <a href="/how-we-rank">See the method</a>.</p></div>
      <div class="card"><h3>Your answers stay with you</h3><p>Quiz answers stay on your device. No account, no cookies, no ad trackers. <a href="/privacy">Privacy</a>.</p></div>
      <div class="card"><h3>Honest labels</h3><p>Sponsored links are marked, and compounded products are always called compounded.</p></div>
    </div>
  </div>
</section>
${newsletterForm({ segment: "general", source: "/", title: "Straight answers, in your inbox", text: "Five short welcome emails over two weeks, then our occasional newsletter: what works, what it costs, and when it’s worth seeing a doctor. Discreet subject lines, no spam, unsubscribe any time." })}`,
    },
  ];
}
