// Quiz 4 "Which service fits me?": the money quiz. Results are drawn in the page by /assets/quiz.js.
import { esc, ARROW, pageNode, crumbsNode, niceDate, FORMAT_LABEL } from "../layout.mjs";
import { newsletterForm } from "../newsletter.mjs";

const QUIZ = "find-your-match";
const PATH = `/quiz/${QUIZ}`;

export function pages(ctx) {
  const quiz = ctx.quizzes[QUIZ];
  const names = ctx.providers.providers.map((p) => p.name);
  const title = "Which ED service fits me? 1-minute quiz | Rise Not Fall";
  const description = "Six questions on dosing, format, budget and what matters most. Get your top 3 US telehealth ED services, ranked by fit, with prices and the reasons why.";
  // Only the fields the matcher needs go into the page.
  const data = {
    checked: ctx.providers.checked,
    formats: FORMAT_LABEL,
    providers: ctx.providers.providers.map(({ id, name, monthly, perDose, ongoingCare, pe, fastOnset, bestFor, products }) => ({ id, name, monthly, perDose, ongoingCare, pe, fastOnset, bestFor, products })),
  };
  return [
    {
      path: PATH,
      title,
      description,
      ogTitle: "Which ED service fits me? Take the 1-minute quiz",
      ogImage: "/og/find-your-match.png",
      ogImageAlt: "Which service fits me? A 1-minute quiz from Rise Not Fall",
      scripts: ["quiz.js"],
      jsonld: [
        pageNode({ path: PATH, name: "Which ED service fits me? Match quiz", description }),
        crumbsNode(PATH, [["Which service fits me? quiz", PATH]]),
      ],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Quiz · 6 questions · 1 min</span>
    <h1>Which service fits me?</h1>
    <p class="lead">Tell us how you’d like to take it, what you want to spend and what matters most. We’ll rank ${names.length} US telehealth services by how well they fit you.</p>
    <div class="btns"><button type="button" class="btn btn-blue" data-quiz-start>Find my match ${ARROW}</button><a class="btn btn-line" href="/compare">See them all side by side</a></div>
    <noscript><p class="callout">The quiz needs JavaScript. You can compare every service on our <a href="/compare">comparison page</a>.</p></noscript>
    <p class="note" style="margin-top:14px">No sign-up. Your answers stay on your device.</p>
  </div>
</section>
<section class="section-tight" id="results" aria-live="polite">
  <div class="wrap" id="match-results" data-checked="${niceDate(ctx.providers.checked)}" hidden></div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    <h2>What we ask, and why</h2>
    <ol class="qlist">${quiz.questions.map((q) => `<li><strong>${esc(q.text)}</strong>${q.hint ? ` ${esc(q.hint)}` : ""}</li>`).join("")}</ol>
    <h2>How the ranking works</h2>
    <p>Each answer adds or takes away points for every product a service offers. A service’s score is its best-fitting product. Ties go to the lower price per dose. The full points table is on <a href="/how-we-rank">How we rank</a>, and the same rules run in your browser.</p>
    <p><strong>Commission never changes the order.</strong> We earn from some of these services, but the scoring doesn’t know which ones or how much.</p>
    <h2>FDA-approved generic or compounded?</h2>
    <p>Generic sildenafil and tadalafil are FDA-approved: they meet the same standards as Viagra and Cialis. Many telehealth products are <strong>compounded</strong> instead. A pharmacy mixes them, sometimes with several active ingredients in one chew or under-the-tongue dose. Compounded drugs are not FDA-approved, and the FDA doesn’t review them for safety or effectiveness before they’re sold. Some of their extra ingredients have far less evidence behind them than sildenafil or tadalafil. That doesn’t make them bad, but you should know which one you’re buying, so we label every product.</p>
    <h2>Services we compare</h2>
    <p>${names.join(", ")}. Prices are ranges taken from provider pages and published reviews, last checked ${niceDate(ctx.providers.checked)}. Every service needs an online consultation, and a licensed clinician decides whether to prescribe.</p>
    <div class="btns"><button type="button" class="btn btn-blue" data-quiz-start>Find my match ${ARROW}</button></div>
  </div>
</section>
${newsletterForm({ segment: "general", source: PATH, title: "Prices change. We’ll tell you.", text: "A few short welcome emails with straight answers you can actually use, then an email when prices or products change at the big ED services. Discreet subject lines, no spam, unsubscribe any time." })}
${ctx.jsonScript("quiz-def", quiz)}
${ctx.jsonScript("providers-data", data)}`,
    },
  ];
}
