// Quiz 3 "Beat the nerves": performance anxiety types, each with three practical techniques.
import { esc, ARROW, pageNode, crumbsNode, sourcesList } from "../layout.mjs";
import { resultPage } from "../results.mjs";

const QUIZ = "performance-anxiety";
const BASE = `/quiz/${QUIZ}`;

const SRC = {
  spa: { title: "Pyke. Sexual performance anxiety. Sex Med Rev 2020", url: "https://pubmed.ncbi.nlm.nih.gov/31447414/" },
  issm: { title: "ISSM: What is sexual performance anxiety and how can one manage it?", url: "https://www.issm.info/sexual-health-qa/what-is-sexual-performance-anxiety-and-how-can-one-manage-it" },
  sensate: { title: "Avery-Clark et al. Sensate focus for sexual concerns: an updated, critical literature review. Curr Sex Health Rep 2019", url: "https://link.springer.com/article/10.1007/s11930-019-00197-9" },
  niddk: { title: "NIDDK: Symptoms and causes of erectile dysfunction", url: "https://www.niddk.nih.gov/health-information/urologic-diseases/erectile-dysfunction/symptoms-causes" },
};

const SOFT = "Some men use an as-needed option as a safety net while they work on the head side. These are the simplest, lowest-cost ones.";
const SOFT_MATCHES = (r) => [
  { provider: "bluechew", product: "bc-sil", why: ["Low-cost, as-needed chewable: a safety net, not a fix", "Plans you can pause or cancel"] },
  { provider: "hims", product: "hims-sil", why: ["FDA-approved generic sildenafil, the standard as-needed option", "Messaging with a provider if questions come up"] },
];

const RESULTS = [
  {
    id: "spectator",
    name: "The Spectator",
    title: "The Spectator: watching yourself during sex | Rise Not Fall",
    description: "Your anxiety type: you watch yourself instead of being in the moment. Why that switches arousal off, and three techniques to get back in your body.",
    lead: "You’re watching yourself instead of being there. The more you check, the less you feel.",
    stats: [["Anxiety type", "Spectator"], ["Where it hits", "During sex"], ["Fix", "Attention"]],
    techniquesTitle: "Three things to try",
    techniques: [
      ["Notice the check, then let it go", "When you catch yourself thinking “is it working?”, don’t fight the thought. Name it (“checking again”), then put your attention on one sensation: their skin, your breathing, warmth. You’ll drift back to checking; that’s normal. Come back again."],
      ["Touch without a goal", "Sex therapists use an exercise called sensate focus: you and your partner take turns touching, with penetration off the table for a while. With nothing to achieve, there’s nothing to watch, and your body can do its own thing."],
      ["Slow everything down", "Rushing keeps you in your head. Longer foreplay, slower breathing and more time give arousal a chance to build before you start judging it."],
    ],
    matchIntro: SOFT,
    body: `
<h2>What this type means</h2>
<p>Sex therapists call this “spectatoring”: stepping outside the moment to monitor your own performance. It’s one of the most common forms of sexual performance anxiety. The trouble is that arousal needs your attention on what you’re feeling. When your attention moves to checking, arousal drops, which gives you something to worry about, which pulls your attention further away.</p>
<p>The fix isn’t to try harder. It’s to practice putting your attention back on sensation, again and again, until it becomes the habit.</p>
<h2>When to get help</h2>
<p>If it doesn’t ease within a few months, a sex therapist or a therapist who uses CBT can help a lot. If erections are also weaker on your own or in the morning, check the physical side with the <a href="/quiz/physical-or-mental#start">Physical or mental? quiz</a>.</p>`,
    sources: [SRC.issm, SRC.sensate, SRC.spa],
  },
  {
    id: "pressure-cooker",
    name: "The Pressure Cooker",
    title: "The Pressure Cooker: pressure to perform | Rise Not Fall",
    description: "Your anxiety type: pressure to perform, from yourself or a partner. Why expectations backfire in bed, and three techniques to turn the heat down.",
    lead: "Expectations are doing the damage, whether they’re yours or your partner’s. Turn the heat down and things start working again.",
    stats: [["Anxiety type", "Pressure"], ["Where it hits", "Before sex"], ["Fix", "Expectations"]],
    techniquesTitle: "Three things to try",
    techniques: [
      ["Say it out loud", "Tell your partner, simply: “I put a lot of pressure on myself and it gets in the way.” Many partners are relieved to hear it, and once it’s said, it loses a lot of its power."],
      ["Change what counts as good sex", "If success means a perfect erection and a long finish, every time is a test. Make it about pleasure and closeness instead, for both of you, and the test disappears."],
      ["Breathe out longer than you breathe in", "Before and during sex, try breathing in for four and out for six. Slow breathing with a longer out-breath helps many people settle the stress that fights arousal."],
    ],
    matchIntro: SOFT,
    body: `
<h2>What this type means</h2>
<p>You feel you have to deliver, and that pressure arrives before sex even starts. It might come from your own standards, from what you think your partner expects, or from comparing yourself with porn. Anxiety and stress are recognized causes of erection problems, and pressure to perform is one of the most direct routes there.</p>
<p>The good news: expectations are something you can change. Many men find that once sex stops being a performance, performance stops being a problem.</p>
<h2>When to get help</h2>
<p>If the pressure is tied up with your relationship, couples or sex therapy can help both of you. If you feel anxious or low most of the time, not just about sex, talk to a doctor: general anxiety and depression are treatable, and treating them often helps in bed too.</p>`,
    sources: [SRC.spa, SRC.niddk, SRC.issm],
  },
  {
    id: "new-partner-nerves",
    name: "New-Partner Nerves",
    shareAs: "I’ve got New-Partner Nerves",
    title: "New-Partner Nerves: anxiety with someone new | Rise Not Fall",
    description: "Your anxiety type: nerves that show up with someone new. Why it’s so common, why it usually fades, and three techniques for the first few times.",
    lead: "Fine once you’re comfortable, shaky with someone new. That’s really common, and it usually fades as trust builds.",
    stats: [["Anxiety type", "Newness"], ["Where it hits", "First times"], ["Outlook", "Good"]],
    techniquesTitle: "Three things to try",
    techniques: [
      ["Take more time before sex", "Nerves fade as you get comfortable with someone. Let the first few times be about making out and getting to know each other, not a big performance."],
      ["Say something light", "“I get a bit nervous with someone new” is honest, human and takes the pressure off. It’s far less awkward than it sounds, and plenty of people find it endearing."],
      ["Keep the drinks to one or two", "A drink can settle nerves, but more than a couple dulls arousal. Plenty of first-time misses are really about alcohol."],
    ],
    matchIntro: SOFT,
    body: `
<h2>What this type means</h2>
<p>Being with someone new means wanting to make a good impression, not knowing what they like, and not knowing how they’ll react if something goes wrong. That’s a lot of uncertainty, and uncertainty feeds anxiety. Condoms, unfamiliar places and a few drinks can add to it.</p>
<p>For most men, these nerves fade as trust builds. The goal is to get through the first few times without turning one wobble into a pattern.</p>
<h2>When to get help</h2>
<p>If it keeps happening even once you know someone well, or you’re starting to avoid dating because of it, a sex therapist can help. And if it also happens on your own, try the <a href="/quiz/physical-or-mental#start">Physical or mental? quiz</a>.</p>`,
    sources: [SRC.issm, SRC.spa],
  },
  {
    id: "bad-night-loop",
    name: "The Bad-Night Loop",
    shareAs: "I’m in a Bad-Night Loop",
    title: "The Bad-Night Loop: one miss feeds the next | Rise Not Fall",
    description: "Your anxiety type: one bad night made you worry about the next. How the loop works, how to break it, and three techniques to get your confidence back.",
    lead: "One bad night made you worry about the next one, and the worry is keeping it going. Loops like this can be broken.",
    stats: [["Anxiety type", "Loop"], ["Where it hits", "Next time"], ["Fix", "Break the streak"]],
    techniquesTitle: "Three things to try",
    techniques: [
      ["File the bad night where it belongs", "One miss is common and usually has a boring cause: tiredness, alcohol, stress. It doesn’t predict the next time. Remind yourself of that, out loud if it helps."],
      ["Lower the stakes on purpose", "Plan some time together where penetration is off the table. With no test to fail, arousal comes back, and the streak breaks without you forcing it."],
      ["Stop testing yourself", "Checking whether it works (alone or with a partner) keeps the loop going. Let your body show you it works when you’re not watching."],
    ],
    matchIntro: "Breaking the streak is often the hardest part. Some men use an as-needed option for a few weeks to do exactly that, while they work on the head side.",
    body: `
<h2>What this type means</h2>
<p>This is the classic anxiety cycle: a difficult night, then worry about the next one, then the worry makes the next one harder, which proves the worry right. Sexual medicine experts describe exactly this pattern as the core of performance anxiety.</p>
<p>The loop isn’t about your body; it’s about expectation. Which means it can be broken: usually by a few good experiences in a row, made easier by lowering the stakes.</p>
<h2>When to get help</h2>
<p>If the loop has lasted months, or you’re avoiding sex because of it, a sex therapist can help you break it faster. A short course of an as-needed tablet is another way some men break the streak; it’s a prescription medicine, and a clinician decides whether it fits. If morning erections have also disappeared, check the physical side with the <a href="/quiz/physical-or-mental#start">Physical or mental? quiz</a>.</p>`,
    sources: [SRC.issm, SRC.spa, SRC.niddk],
  },
].map((r) => ({ ...r, matches: r.matches || SOFT_MATCHES(r) }));

export function pages(ctx) {
  const quiz = ctx.quizzes[QUIZ];
  const title = "Performance anxiety quiz: beat the nerves | Rise Not Fall";
  const description = "Eight questions about when nerves hit and what goes through your head. Find your anxiety type and three practical techniques that fit it.";
  const q = {
    id: QUIZ, title: "Beat the nerves", base: BASE, length: "3-minute",
    newsletter: {
      segment: "confidence",
      title: "The 7-day confidence reset",
      text: "Five short emails over 7 days, each with one small practice that takes the pressure off. Then our occasional newsletter. Discreet subject lines, no spam, unsubscribe any time.",
    },
  };
  const out = [
    {
      path: BASE,
      title,
      description,
      ogTitle: "Beat the nerves: what’s your anxiety type?",
      ogImage: "/og/performance-anxiety.png",
      ogImageAlt: "Beat the nerves: a 3-minute quiz from Rise Not Fall",
      scripts: ["quiz.js"],
      jsonld: [pageNode({ path: BASE, name: "Beat the nerves: performance anxiety quiz", description }), crumbsNode(BASE, [["Beat the nerves quiz", BASE]])],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Quiz · 8 questions · 3 min</span>
    <h1>Beat the nerves</h1>
    <p class="lead">Performance anxiety isn’t one thing. Find out which kind you have, and get three techniques that work for it, straight away.</p>
    <div class="btns"><button type="button" class="btn btn-blue" data-quiz-start>Find my type ${ARROW}</button></div>
    <noscript><p class="callout">The quiz needs JavaScript. You can still read the four types below.</p></noscript>
    <p class="note" style="margin-top:14px">No sign-up. Your answers stay on your device.</p>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    <h2>The four types</h2>
    <ul>
      ${RESULTS.map((r) => `<li><a href="${BASE}/${r.id}"><strong>${r.name}</strong></a>: ${esc(r.lead.split(". ")[0])}.</li>`).join("\n      ")}
    </ul>
    <h2>Why it happens</h2>
    <p>Worrying about how you’ll perform pulls your attention away from what you’re feeling, and arousal depends on that attention. A miss then gives you more to worry about next time. Experts describe this cycle as the heart of sexual performance anxiety, and it’s among the most common sexual complaints men have.</p>
    <p>It’s also very workable. Techniques that move your focus back onto sensation and take the pressure off sex are the usual first steps, and a sex therapist can help when they’re not enough.</p>
    <h2>What the quiz asks</h2>
    <ol class="qlist">${quiz.questions.map((x) => `<li>${esc(x.text)}</li>`).join("")}</ol>
    <p>If erections are also weaker on your own or in the morning, the <a href="/quiz/physical-or-mental#start">Physical or mental? quiz</a> is a better fit.</p>
    <div class="btns"><button type="button" class="btn btn-blue" data-quiz-start>Find my type ${ARROW}</button></div>
    ${sourcesList([SRC.issm, SRC.spa, SRC.sensate])}
  </div>
</section>
${ctx.jsonScript("quiz-def", quiz)}`,
    },
  ];
  for (const r of RESULTS) out.push(resultPage(ctx, q, r, RESULTS));
  return out;
}
