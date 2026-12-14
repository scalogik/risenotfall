// Quiz 1 "Physical or mental?": landing page + one static page per result.
import { esc, ARROW, pageNode, crumbsNode, sourcesList, matchCard } from "../layout.mjs";

const QUIZ = "physical-or-mental";
const BASE = `/quiz/${QUIZ}`;

const SRC = {
  niddkCauses: { title: "NIDDK: Symptoms and causes of erectile dysfunction", url: "https://www.niddk.nih.gov/health-information/urologic-diseases/erectile-dysfunction/symptoms-causes" },
  niddkFacts: { title: "NIDDK: Definition and facts for erectile dysfunction", url: "https://www.niddk.nih.gov/health-information/urologic-diseases/erectile-dysfunction/definition-facts" },
  aua: { title: "Burnett et al. Erectile Dysfunction: AUA Guideline. J Urol 2018", url: "https://pubmed.ncbi.nlm.nih.gov/29746858/" },
  auaPress: { title: "AUA: new clinical guideline for erectile dysfunction (2018)", url: "https://auanet.org/about-us/media-center/press-center/aua-releases-new-clinical-guideline-for-diagnosis-and-treatment-of-erectile-dysfunction" },
  young: { title: "Capogrosso et al. One patient out of four with newly diagnosed ED is a young man. J Sex Med 2013 (news release)", url: "https://www.eurekalert.org/news-releases/757639" },
  acc: { title: "ACC: ED as a cardiovascular risk-enhancing factor (Princeton IV)", url: "https://www.acc.org/Latest-in-Cardiology/Articles/2024/09/23/10/45/Erectile-Disfunction-as-an-ASCVD-Risk-Enhancing-Factor" },
};

const RESULTS = [
  {
    id: "overthinker",
    name: "The Overthinker",
    title: "The Overthinker: when ED is mostly nerves | Rise Not Fall",
    description: "Fine alone or in the morning, wobbly when it counts? That pattern usually points to nerves, not plumbing. What it means, what helps and options that fit.",
    lead: "Your body works. Pressure gets in first. Fine alone or in the morning, wobbly when it counts: that pattern usually points to nerves, not plumbing.",
    stats: [["Main signal", "Head"], ["Body signs", "Few"], ["How common", "Very"]],
    matchIntro: "As-needed options that work as a low-cost safety net while you work on the head side.",
    matches: [
      { provider: "bluechew", product: "bc-sil", why: ["Low-cost, as-needed chewable: a simple safety net while you rebuild confidence", "Plans you can pause or cancel, so you’re not locked in"] },
      { provider: "hims", product: "hims-sil", why: ["FDA-approved generic sildenafil, the most studied as-needed option", "Messaging with a provider if questions come up"] },
    ],
    body: `
<h2>What this result means</h2>
<p>Your answers lean toward the mental side. It works when there’s no pressure (on your own, or in the morning), it started fairly suddenly, and it gets worse in certain situations, like a new partner or a stressful week. Erections during sleep and on your own happen without any performance pressure, so when they’re fine, blood flow and nerves are usually doing their job.</p>
<p>That doesn’t mean it’s “all in your head” in a dismissive way. Anxiety, stress, low mood and low confidence are listed as real causes of ED by the US National Institutes of Health, right alongside physical ones. Worry also feeds itself: one bad night makes you watch yourself the next time, and watching yourself is exactly what switches arousal off.</p>
<p>You’re far from alone. In one clinic study, about 1 in 4 men seeking help for new ED were 40 or younger.</p>
<h2>What helps</h2>
<ol class="steps">
<li><strong>Take the test off the table.</strong> Agree with your partner that tonight isn’t about penetration. Pressure drops, and erections often come back on their own.</li>
<li><strong>Get out of your head and into your senses.</strong> Notice touch, warmth and breathing. When you catch yourself checking “is it working?”, bring your attention back to what you feel.</li>
<li><strong>Go easy on alcohol beforehand.</strong> One drink can calm nerves; several dull the response.</li>
<li><strong>Sleep, move and manage stress.</strong> Boring, but all three affect arousal.</li>
<li><strong>Talk to someone.</strong> A sex therapist, or a therapist who uses CBT, works on exactly this. If you feel low most days, tell a doctor: depression is a known cause of ED, and it’s treatable.</li>
<li><strong>Use a short-term safety net if you want one.</strong> Some men use an as-needed tablet for a while to break the worry loop. It’s a prescription medicine, so a clinician decides whether it’s right for you.</li>
</ol>
<h2>When to see a doctor</h2>
<p>See a doctor if things don’t improve within a few months, if it starts happening on your own too, if you notice pain or a new bend, or if you have any heart symptoms.</p>`,
    sources: [SRC.niddkCauses, SRC.niddkFacts, SRC.young],
  },
  {
    id: "flow-check",
    name: "The Flow Check",
    title: "The Flow Check: when ED looks physical | Rise Not Fall",
    description: "Your answers point to a physical cause. That’s very treatable, and worth a check-up, because ED can be an early sign of heart disease. Here’s what to do next.",
    lead: "Likely physical. Very treatable, and worth a check-up, because ED can be an early heart signal.",
    stats: [["Main signal", "Body"], ["Check-up", "Worth it"], ["Options", "Plenty"]],
    matchIntro: "Services with FDA-approved generic tablets and a daily option, plus a low-cost alternative.",
    matches: [
      { provider: "hims", product: "hims-tad", why: ["FDA-approved generic tadalafil, with a daily option so timing stops mattering", "Messaging with a provider included for follow-up questions"] },
      { provider: "bluechew", product: "bc-dailytad", why: ["The lowest-cost way to try treatment, including a daily chewable", "Plans you can pause or cancel"] },
    ],
    body: `
<h2>What this result means</h2>
<p>Your answers lean toward physical causes: it happens in most situations, including on your own; morning erections have become rarer; it crept in gradually; and you have health factors or medicines that are known to affect erections.</p>
<p>Erections depend on healthy blood vessels and nerves. Diabetes, high blood pressure, heart and blood-vessel disease, smoking and carrying extra weight can all affect them. The arteries involved are small, so trouble can show up there before it shows up anywhere else. That’s why the American Urological Association advises that ED is a risk marker for heart disease, and says it can come years before a heart problem does.</p>
<p>Some common medicines, including antidepressants and blood-pressure medicines, can also cause ED. Don’t stop a prescribed medicine on your own. Ask the prescriber whether there’s an alternative.</p>
<h2>What helps</h2>
<ol class="steps">
<li><strong>Book a check-up.</strong> Ask for your blood pressure, blood sugar and cholesterol to be checked, and mention the ED. It’s useful information for your doctor, not an awkward aside.</li>
<li><strong>Review your medicines</strong> with whoever prescribes them.</li>
<li><strong>Move more, stop smoking and drink less.</strong> What’s good for your heart is good for blood flow everywhere.</li>
<li><strong>Consider treatment.</strong> Tablets such as sildenafil and tadalafil are a common first option and can be prescribed online after a consultation. Tell the clinician about every medicine you take: these tablets must never be combined with nitrates.</li>
</ol>
<h2>When to see a doctor</h2>
<p>Soon. This result is a good reason for a routine check-up even if you also start treatment online. Get urgent care for chest pain, shortness of breath or an erection that lasts more than 4 hours.</p>`,
    sources: [SRC.niddkCauses, SRC.niddkFacts, SRC.aua, SRC.auaPress, SRC.acc],
  },
  {
    id: "mixed-signals",
    name: "Mixed Signals",
    title: "Mixed Signals: when ED is body and mind | Rise Not Fall",
    description: "Some of your answers point to your body, some to your head. That mix is very common. Here’s how the two feed each other, what helps and options that fit.",
    lead: "Both are in play, which is a very common picture. Often a body factor starts it and worry keeps it going.",
    stats: [["Main signal", "Both"], ["Check-up", "Worth it"], ["Plan", "Two-track"]],
    matchIntro: "A standard generic, a low-cost chewable and a faster premium blend, so you can choose by budget and style.",
    matches: [
      { provider: "hims", product: "hims-sil", why: ["FDA-approved generic sildenafil or tadalafil, the standard first option", "Messaging with a provider to adjust as you go"] },
      { provider: "bluechew", product: "bc-sil", why: ["Low-cost, as-needed chewable for taking the pressure off", "Plans you can pause or cancel"] },
      { provider: "rugiet", product: "rugiet-ready", why: ["A premium blend for men who want less planning: Rugiet says Ready can work in about 15 minutes", "Contains tadalafil, which has a long window"] },
    ],
    body: `
<h2>What this result means</h2>
<p>Some of your answers point to your body (health factors, medicines, a gradual start or fewer morning erections) and some point to your head (it depends on the situation, or it works fine on your own sometimes). That combination is very common.</p>
<p>The two feed each other. A physical factor causes a miss; the memory of that miss makes you anxious next time; the anxiety makes another miss more likely. Treating only one side often leaves the other in charge, so the best plan usually works on both.</p>
<h2>What helps</h2>
<ol class="steps">
<li><strong>Get the body side checked.</strong> A routine check-up with blood pressure, blood sugar and cholesterol rules out the things worth catching early.</li>
<li><strong>Take the pressure off.</strong> Agree that sex doesn’t have to mean penetration every time, and focus on sensation instead of checking how things are going.</li>
<li><strong>Look at the everyday stuff.</strong> Sleep, alcohol, smoking and activity all affect erections.</li>
<li><strong>Consider treatment as a bridge.</strong> An as-needed or daily tablet can break the worry loop while you work on the rest. It’s a prescription medicine, and a clinician decides whether it suits you.</li>
<li><strong>Talk it through.</strong> A sex therapist can help with the anxious side, and a doctor with the physical side. Many men use both.</li>
</ol>
<h2>When to see a doctor</h2>
<p>Book a routine check-up, especially if you have diabetes, high blood pressure or heart problems, or take medicines that can affect erections. Don’t stop a prescribed medicine without talking to the prescriber.</p>`,
    sources: [SRC.niddkCauses, SRC.niddkFacts, SRC.aua],
  },
  {
    id: "all-systems-go",
    name: "All Systems Go",
    title: "All Systems Go: no real ED signs | Rise Not Fall",
    description: "You said it rarely happens. Occasional misses are normal and aren’t ED. Here’s when it’s worth a check, and options if you want an extra edge anyway.",
    lead: "Sounds normal. Occasional misses happen to everyone. Want an extra edge?",
    stats: [["Main signal", "Nothing big"], ["Worry level", "Low"], ["Next step", "Optional"]],
    matchIntro: "Popular options with men who don’t have a real problem but want more confidence or a longer window.",
    matches: [
      { provider: "bluechew", product: "bc-tad", why: ["Low-cost chewable tadalafil with a long window, so less planning", "Plans you can pause or cancel"] },
      { provider: "rugiet", product: "rugiet-ready", why: ["Rugiet says Ready can work in about 15 minutes", "Premium price per dose"] },
      { provider: "hims", product: "hims-tad", why: ["FDA-approved generic tadalafil, as needed or daily", "Messaging with a provider included"] },
    ],
    body: `
<h2>What this result means</h2>
<p>You said it rarely happens. Almost every man has the odd night where things don’t cooperate: too much to drink, too tired, too stressed, too distracted. That isn’t erectile dysfunction. ED means trouble getting or keeping an erection firm enough for sex that keeps happening, not a one-off.</p>
<p>If you ticked health factors like diabetes, high blood pressure or heart problems, a routine check-up is still a good idea. Erections can be one of the first places changes in blood flow show up, so mention any change early.</p>
<h2>Want an extra edge?</h2>
<p>Some men without ED use prescription options for confidence or a longer window, especially with a new partner. Whether that’s appropriate is a decision for a licensed clinician, who will ask about your health and medicines first. If you’re curious, the options above are the ones men in your position most often look at.</p>
<p>Prefer to work on it without medicine? Sleep, exercise, less alcohol and less pressure on yourself all help, and they cost nothing.</p>
<h2>When to see a doctor</h2>
<p>If it starts happening regularly, if morning erections disappear, or if you notice pain or a new bend, see a doctor.</p>`,
    sources: [SRC.niddkFacts, SRC.niddkCauses],
  },
];

export function pages(ctx) {
  const quiz = ctx.quizzes[QUIZ];
  const checked = ctx.providers.checked;
  const out = [];

  // ---------- landing ----------
  const landTitle = "Is ED physical or mental? 2-minute quiz | Rise Not Fall";
  const landDesc = "Seven private questions about when it happens, how it started and your health. Find out if your body, your head or both are in play, and what to do next.";
  out.push({
    path: BASE,
    title: landTitle,
    description: landDesc,
    ogTitle: "Physical or mental? Take the 2-minute quiz",
    ogImage: "/og/physical-or-mental.png",
    ogImageAlt: "Physical or mental? A 2-minute quiz from Rise Not Fall",
    scripts: ["quiz.js"],
    jsonld: [
      pageNode({ path: BASE, name: "Physical or mental? ED quiz", description: landDesc }),
      crumbsNode(BASE, [["Physical or mental? quiz", BASE]]),
    ],
    body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Quiz · 7 questions · 2 min</span>
    <h1>Physical or mental?</h1>
    <p class="lead">Seven quick questions about when it happens and what’s going on in your life. You’ll get a plain-English read on whether your body, your head or both are in play, and options that fit.</p>
    <div class="btns"><button type="button" class="btn btn-blue" data-quiz-start>Start the quiz ${ARROW}</button></div>
    <noscript><p class="callout">The quiz needs JavaScript. You can still read the four possible results below.</p></noscript>
    <p class="note" style="margin-top:14px">No sign-up. Your answers stay on your device. General information, not a diagnosis.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap grid grid-2">
    <div class="card">
      <h2 style="font-size:1.5rem">Signs that point to your head</h2>
      <ul>
        <li>It works on your own or in the morning</li>
        <li>It started suddenly</li>
        <li>It depends on the situation: a new partner, stress, pressure</li>
        <li>It’s more common in younger men</li>
      </ul>
    </div>
    <div class="card">
      <h2 style="font-size:1.5rem">Signs that point to your body</h2>
      <ul>
        <li>It happens every time, including on your own</li>
        <li>It came on gradually</li>
        <li>Diabetes, high blood pressure, heart problems, smoking or extra weight</li>
        <li>Some medicines, such as antidepressants or blood-pressure tablets</li>
      </ul>
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    <h2>What the quiz asks</h2>
    <ol class="qlist">${quiz.questions.map((q) => `<li>${esc(q.text)}</li>`).join("")}</ol>
    <p>Each answer nudges a “head” score or a “body” score. Erections during sleep, for example, happen without any performance pressure, so if they still show up, blood flow is often working fine. The quiz is our own, written from public medical guidance. It isn’t a medical test and can’t diagnose anything.</p>
    <h2>The four results</h2>
    <ul>
      ${RESULTS.map((r) => `<li><a href="${BASE}/${r.id}"><strong>${r.name}</strong></a>: ${esc(r.lead.split(". ")[0])}.</li>`).join("\n      ")}
    </ul>
    <h2>Why it’s worth knowing</h2>
    <p>ED is common: between 30 and 50 million men in the US have it, according to the National Institutes of Health. It isn’t a routine part of getting older, and it often has a cause you can do something about. Knowing which side it’s coming from helps you pick the right next step, whether that’s a check-up, a different approach to sex, treatment, or all three.</p>
    <p>There’s another reason to pay attention: the American Urological Association advises that ED can be an early warning sign of heart disease. If your result points to your body, that’s worth a routine check.</p>
    <div class="btns"><button type="button" class="btn btn-blue" data-quiz-start>Take the quiz ${ARROW}</button><a class="btn btn-line" href="/quiz/find-your-match#start">Skip to service matching</a></div>
    ${sourcesList([SRC.niddkFacts, SRC.niddkCauses, SRC.aua, SRC.auaPress])}
  </div>
</section>
${ctx.jsonScript("quiz-def", quiz)}`,
  });

  // ---------- results ----------
  for (const r of RESULTS) {
    const path = `${BASE}/${r.id}`;
    const others = RESULTS.filter((x) => x.id !== r.id);
    const cards = r.matches.map((m, i) => matchCard({ ...m, providerData: ctx.provider(m.provider) }, i, { quiz: QUIZ, result: r.id, checked }));
    out.push({
      path,
      title: r.title,
      description: r.description,
      ogTitle: `I’m ${r.name.replace(/^The /, "a ").replace(/^a ([AEIOU])/, "an $1")}. Physical or mental?`,
      ogImage: `/og/${QUIZ}-${r.id}.png`,
      ogImageAlt: `${r.name}: a result from the Physical or mental? quiz`,
      bodyData: { quiz: QUIZ, result: r.id },
      jsonld: [
        pageNode({ path, name: `${r.name}: Physical or mental? quiz result`, description: r.description }),
        crumbsNode(path, [["Physical or mental? quiz", BASE], [r.name, path]]),
      ],
      body: `
<section class="hero hero-result dark on-dark">
  <div class="wrap">
    <p data-shared-result class="note">Someone shared this result? <a href="${BASE}#start">Take the 2-minute quiz</a> to get your own.</p>
    <span class="sticker" data-own-result hidden>Your result</span>
    <h1>${esc(r.name)}</h1>
    <p class="lead">${esc(r.lead)}</p>
  </div>
</section>
<section class="section matches-first">
  <div class="wrap">
    <h2>Your matches</h2>
    <p class="sub">${esc(r.matchIntro)}</p>
    <div class="matches ${r.matches.length === 3 ? "three" : "two"}">
${cards.join("\n")}
    </div>
    <p class="disclose">Sponsored: we may earn a commission if you sign up through these buttons. It never changes which services we show. A licensed clinician decides whether any prescription is right for you.</p>
    <a class="row-link" href="/quiz/find-your-match#start" style="margin-top:20px"><span><span class="t">Match on price and format</span><span class="d">The 1-minute “Which service fits me?” quiz ranks all five services for you.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    <ul class="stats light" aria-label="Your result at a glance">${r.stats.map(([k, v]) => `<li><span class="k">${k}</span><span class="v">${v}</span></li>`).join("")}</ul>
${r.body.trim()}
    <h2>Other results</h2>
    <ul>
      ${others.map((o) => `<li><a href="${BASE}/${o.id}">${o.name}</a>: ${esc(o.lead.split(". ")[0])}.</li>`).join("\n      ")}
    </ul>
    <div class="btns"><a class="btn btn-dark" href="${BASE}#start">Retake the quiz</a><a class="btn btn-line" href="/compare">Compare all services</a></div>
    ${sourcesList(r.sources)}
    <p class="note">General information, not a diagnosis. Prescription treatment requires a licensed clinician’s approval. Never combine ED medicines with nitrates or poppers.</p>
  </div>
</section>`,
    });
  }
  return out;
}
