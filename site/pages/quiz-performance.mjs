// Quiz 2 "Your performance profile": social-first, for men who want more, not men with a problem.
import { esc, ARROW, pageNode, crumbsNode, sourcesList } from "../layout.mjs";
import { resultPage } from "../results.mjs";

const QUIZ = "performance";
const BASE = `/quiz/${QUIZ}`;

const SRC = {
  cialis: { title: "FDA label: Cialis (tadalafil), on DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=6a6aa912-9a5d-4614-a2ce-53afb212aa12" },
  viagra: { title: "FDA labels: Viagra (sildenafil), on DailyMed", url: "https://dailymed.nlm.nih.gov/dailymed/search.cfm?labeltype=all&query=VIAGRA" },
  auaPE: { title: "AUA/SMSNA: Disorders of Ejaculation guideline", url: "https://www.auanet.org/guidelines-and-quality/guidelines/disorders-of-ejaculation" },
  pelvic: { title: "Myers & Smith. Pelvic floor muscle training improves ED and premature ejaculation: a systematic review. Physiotherapy 2019", url: "https://pubmed.ncbi.nlm.nih.gov/30979506/" },
  behav: { title: "Cooper et al. Behavioral therapies for premature ejaculation: a systematic review. Sex Med 2015", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4599555" },
  spa: { title: "Pyke. Sexual performance anxiety. Sex Med Rev 2020", url: "https://pubmed.ncbi.nlm.nih.gov/31447414/" },
  issm: { title: "ISSM: What is sexual performance anxiety and how can one manage it?", url: "https://www.issm.info/sexual-health-qa/what-is-sexual-performance-anxiety-and-how-can-one-manage-it" },
  fdaComp: { title: "FDA: Compounding and the FDA, questions and answers", url: "https://www.fda.gov/drugs/human-drug-compounding/compounding-and-fda-questions-and-answers" },
};

const RESULTS = [
  {
    id: "sprinter",
    name: "The Sprinter",
    title: "The Sprinter: how to last longer in bed | Rise Not Fall",
    description: "Your profile: strong start, early finish. The techniques that help men last longer, the prescription options, and the services that offer them.",
    lead: "Strong start, early finish. You want more time, and that’s the most common upgrade men ask for.",
    stats: [["Upgrade", "Time"], ["Fixability", "High"], ["Best first step", "Technique"]],
    matchIntro: "Services with a lasting-longer option. Both need an online consult first.",
    matches: [
      { provider: "rugiet", product: "rugiet-golong", why: ["Built for lasting longer: tadalafil plus paroxetine in one dose", "Taken before sex, no daily pill"] },
      { provider: "hims", product: "hims-pe", why: ["Lasting-longer options including daily sertraline", "Ongoing messaging with a provider to adjust the plan"] },
    ],
    body: `
<h2>What this profile means</h2>
<p>You picked lasting longer as your first upgrade. Finishing sooner than you’d like is extremely common, and most of the time it’s not a medical problem at all. Doctors only call it premature ejaculation when it’s consistent, you feel you have little control, and it bothers you or your partner. The American Urological Association’s guideline puts the line at around two minutes or less of penetration, every time or nearly every time.</p>
<p>Either way, the same things help, and you can start without a prescription.</p>
<h2>What helps</h2>
<ol class="steps">
<li><strong>Stop-start.</strong> Get close, stop all stimulation until the urge fades, then carry on. Repeat a few times. It trains you to recognize the point of no return before you reach it. The squeeze technique, pressing just below the head for a few seconds, works the same way.</li>
<li><strong>Train your pelvic floor.</strong> These are the muscles you’d use to stop peeing midstream. A systematic review found pelvic floor training helped men with early ejaculation, though no single routine has been shown to be best. Try a few sets of 10 slow squeezes a day.</li>
<li><strong>Slow the pace and breathe.</strong> Rushed, shallow breathing speeds things up. Slower, deeper breaths and changing position when you’re close both buy time.</li>
<li><strong>Talk about it.</strong> Pressure makes it worse. Sex doesn’t have to end when you finish, and saying so takes a lot of the pressure off.</li>
<li><strong>Prescription options.</strong> If techniques aren’t enough, clinicians can prescribe a daily or before-sex SSRI (such as sertraline or paroxetine) or a numbing spray or cream. No medicine is FDA-approved specifically for early ejaculation, so these are used off-label, and a clinician decides whether they suit you.</li>
</ol>`,
    sources: [SRC.auaPE, SRC.pelvic, SRC.behav],
  },
  {
    id: "maximizer",
    name: "The Maximizer",
    title: "The Maximizer: strongest ED options compared | Rise Not Fall",
    description: "Your profile: you want the strongest, fastest option. What the multi-ingredient blends are, what the evidence says, and the services that offer them.",
    lead: "You want the strongest, fastest option on the menu, and you don’t mind paying for it.",
    stats: [["Upgrade", "Power"], ["Style", "Premium"], ["Know this", "Compounded"]],
    matchIntro: "Multi-ingredient blends that dissolve under the tongue. All three are compounded, not FDA-approved.",
    matches: [
      { provider: "rugiet", product: "rugiet-ready", why: ["Rugiet says Ready can work in about 15 minutes", "Sildenafil, tadalafil and apomorphine in one dose"] },
      { provider: "braverx", product: "brave-surgemax", why: ["Three actives in a tablet that dissolves under the tongue", "Daily versions available too"] },
      { provider: "medvi-quad", product: "medvi-quad", why: ["Four actives in one under-the-tongue liquid", "Flat monthly price"] },
    ],
    body: `
<h2>What this profile means</h2>
<p>You want firmer, faster or more, and you’re drawn to the premium options. That’s exactly who the multi-ingredient blends are marketed to: products that put two PDE5 drugs (sildenafil and tadalafil) together, sometimes with extras like apomorphine, PT-141 or L-citrulline, in a dose that dissolves under your tongue.</p>
<h2>What you should know first</h2>
<ul>
<li><strong>They’re compounded.</strong> A pharmacy mixes them, and the FDA doesn’t review compounded drugs for safety, effectiveness or quality before they’re sold.</li>
<li><strong>The extras have less evidence.</strong> Sildenafil and tadalafil are among the most studied medicines there are. Apomorphine, PT-141 and the other add-ons have far less evidence for ED, and these blends haven’t been through the large trials the standard tablets have.</li>
<li><strong>Stronger isn’t always better.</strong> For many men, the right dose of a single standard tablet does the job. More active ingredients can also mean more side effects, such as headache, flushing or nausea.</li>
<li><strong>Speed claims are the providers’.</strong> “Works in 15 minutes” is a marketing claim from the brand, not something we’ve verified.</li>
</ul>
<p>If you go premium, tell the clinician about every medicine you take. None of these can be combined with nitrates, and a clinician decides whether a prescription suits you.</p>`,
    sources: [SRC.fdaComp, SRC.cialis, SRC.viagra],
  },
  {
    id: "weekend-warrior",
    name: "The Weekend Warrior",
    title: "The Weekend Warrior: tadalafil’s long window | Rise Not Fall",
    description: "Your profile: spontaneous, not scheduled. Why a long-window option suits you, how tadalafil differs from sildenafil, and the services that offer it.",
    lead: "Spontaneous, not scheduled. You want something that’s ready when the moment is, not one you have to time.",
    stats: [["Upgrade", "Freedom"], ["Window", "Long"], ["Planning", "Minimal"]],
    matchIntro: "Long-window tadalafil options, from a standard generic to a low-cost chewable.",
    matches: [
      { provider: "hims", product: "hims-tad", why: ["FDA-approved generic tadalafil, as needed or daily", "Messaging with a provider included"] },
      { provider: "bluechew", product: "bc-tad", why: ["Low-cost chewable tadalafil", "Plans you can pause or cancel"] },
    ],
    body: `
<h2>What this profile means</h2>
<p>You like it unplanned, so timing a pill an hour before isn’t your style. That’s the main difference between the two common ED medicines:</p>
<ul>
<li><strong>Sildenafil</strong> (the active ingredient in Viagra) is usually taken about an hour before sex, and its effect lasts a few hours.</li>
<li><strong>Tadalafil</strong> (the active ingredient in Cialis) can improve erections for up to 36 hours after a dose, according to its FDA label. One dose on Friday can cover the weekend.</li>
</ul>
<p>Neither one works on its own: you still need to be aroused. They make it easier for blood flow to do its job when you are.</p>
<h2>Good to know</h2>
<ul>
<li>Tadalafil shouldn’t be taken more than once a day.</li>
<li>Heavy drinking on top of it can lower your blood pressure, so go easy.</li>
<li>If you’re having sex several times a week, a low daily dose may suit you better. See the <a href="${BASE}/daily-driver">Daily Driver</a> profile.</li>
</ul>
<p>Both are prescription medicines. A clinician decides whether one is right for you, and they must never be combined with nitrates.</p>`,
    sources: [SRC.cialis, SRC.viagra],
  },
  {
    id: "daily-driver",
    name: "The Daily Driver",
    title: "The Daily Driver: daily tadalafil explained | Rise Not Fall",
    description: "Your profile: frequent and spontaneous. How daily low-dose tadalafil works, who it suits, and the services that offer a daily option.",
    lead: "Frequent and ready to go. You’d rather not think about timing at all.",
    stats: [["Upgrade", "Readiness"], ["Dosing", "Daily"], ["Timing", "None"]],
    matchIntro: "Services with a daily option, from a standard generic to a premium blend.",
    matches: [
      { provider: "hims", product: "hims-tad", why: ["FDA-approved generic tadalafil for daily use", "Messaging with a provider to fine-tune the dose"] },
      { provider: "braverx", product: "brave-daily", why: ["A daily blend that dissolves under the tongue", "Compounded, at a premium price"] },
    ],
    body: `
<h2>What this profile means</h2>
<p>If sex is a most-days thing, timing a pill each time gets old. That’s what daily tadalafil is for: a low dose (usually 2.5 or 5 mg, according to the FDA label) taken at the same time every day, whenever you have sex.</p>
<h2>Good to know</h2>
<ul>
<li><strong>It takes a few days to build up.</strong> Give it about a week of daily doses before judging it.</li>
<li><strong>It’s a habit, not an emergency button.</strong> Missing doses makes it less reliable.</li>
<li><strong>Cost is per month, not per time.</strong> If you’re having sex several times a week, daily often works out cheaper per time than as-needed doses.</li>
<li><strong>It’s still a prescription medicine.</strong> A clinician checks your health and other medicines first. Never combine it with nitrates, and go easy on alcohol.</li>
</ul>
<p>Prefer something you only take when you need it? See the <a href="${BASE}/weekend-warrior">Weekend Warrior</a> profile.</p>`,
    sources: [SRC.cialis],
  },
  {
    id: "overthinker",
    name: "The Overthinker",
    title: "The Overthinker: building sexual confidence | Rise Not Fall",
    description: "Your profile: your body’s up for it, your head isn’t sure. Why confidence is the most fixable upgrade, what helps, and low-cost safety-net options.",
    lead: "Your body’s up for it. Your head isn’t sure yet. Confidence is the upgrade, and it’s the most fixable one.",
    stats: [["Upgrade", "Confidence"], ["Fixability", "High"], ["Next step", "Beat the nerves"]],
    matchIntro: "Low-cost, as-needed options some men use as a safety net while their confidence comes back.",
    matches: [
      { provider: "bluechew", product: "bc-sil", why: ["The lowest-cost way to try a safety net", "Plans you can pause or cancel"] },
      { provider: "hims", product: "hims-sil", why: ["FDA-approved generic sildenafil, the standard as-needed option", "Messaging with a provider if questions come up"] },
    ],
    body: `
<h2>What this profile means</h2>
<p>You put confidence first, or rated yours low. Worrying about how you’ll perform is one of the most common sexual complaints there is, and it’s not a sign anything is physically wrong. The worry itself gets in the way: it pulls your attention away from what you’re feeling and onto how you’re doing, and arousal drops.</p>
<h2>What helps</h2>
<ol class="steps">
<li><strong>Focus on sensation, not function.</strong> When you notice yourself checking how it’s going, bring your attention back to touch and breathing.</li>
<li><strong>Lower the stakes.</strong> Sex doesn’t have to mean penetration every time. Taking that off the table for a while often brings confidence back on its own.</li>
<li><strong>Cut the distractions.</strong> Phone away, less alcohol, more time.</li>
<li><strong>Find your anxiety type.</strong> The <a href="/quiz/performance-anxiety#start">Beat the nerves quiz</a> works out what kind of nerves you have, with three techniques for each.</li>
</ol>
<p>Some men also use an as-needed tablet for a while as a safety net. It’s a prescription medicine, so a clinician decides whether it’s right for you.</p>`,
    next: { href: "/quiz/performance-anxiety#start", title: "Beat the nerves", desc: "3 minutes to find your anxiety type and the techniques that fit it." },
    sources: [SRC.spa, SRC.issm],
  },
];

export function pages(ctx) {
  const quiz = ctx.quizzes[QUIZ];
  const title = "Sexual performance quiz: what kind are you? | Rise Not Fall";
  const description = "Six quick questions on what you’d upgrade, your timing and your budget. Find your performance profile, what actually works for it, and options that fit.";
  const q = {
    id: QUIZ, title: "Performance profile", base: BASE, length: "90-second",
    newsletter: {
      segment: "performance",
      title: "The performance playbook",
      text: "Five short emails over the next 10 days: lasting longer, timing, what actually works and what’s hype. Then our occasional newsletter. Discreet subject lines, no spam, unsubscribe any time.",
    },
  };
  const out = [
    {
      path: BASE,
      title,
      description,
      ogTitle: "What kind of performer are you? Take the 90-second quiz",
      ogImage: "/og/performance.png",
      ogImageAlt: "Your performance profile: a 90-second quiz from Rise Not Fall",
      scripts: ["quiz.js"],
      jsonld: [pageNode({ path: BASE, name: "Performance profile quiz", description }), crumbsNode(BASE, [["Performance profile quiz", BASE]])],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">Quiz · 6 questions · 90 sec</span>
    <h1>Your performance profile</h1>
    <p class="lead">No problem to fix, you just want more? Six quick questions find your profile and what actually works for it.</p>
    <div class="btns"><button type="button" class="btn btn-blue" data-quiz-start>Find my profile ${ARROW}</button></div>
    <noscript><p class="callout">The quiz needs JavaScript. You can still read the five profiles below.</p></noscript>
    <p class="note" style="margin-top:14px">No sign-up. Your answers stay on your device.</p>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    <h2>The five profiles</h2>
    <ul>
      ${RESULTS.map((r) => `<li><a href="${BASE}/${r.id}"><strong>${r.name}</strong></a>: ${esc(r.lead.split(". ")[0])}.</li>`).join("\n      ")}
    </ul>
    <h2>What the quiz asks</h2>
    <ol class="qlist">${quiz.questions.map((x) => `<li>${esc(x.text)}</li>`).join("")}</ol>
    <p>Your answers point to the profile that fits best. Each profile page explains what works for it, starting with the things that don’t need a prescription, and which services offer the prescription options.</p>
    <h2>Using ED medicines without ED</h2>
    <p>Plenty of men without a real problem are curious about prescription options for confidence or a longer window. They’re still prescription medicines: a licensed clinician will ask about your health and other medicines first and decide whether they’re appropriate. They must never be combined with nitrates. And if something does feel off, such as erections that have changed over time, the <a href="/quiz/physical-or-mental#start">Physical or mental? quiz</a> is a better place to start.</p>
    <div class="btns"><button type="button" class="btn btn-blue" data-quiz-start>Find my profile ${ARROW}</button></div>
    ${sourcesList([SRC.cialis, SRC.auaPE, SRC.fdaComp])}
  </div>
</section>
${ctx.jsonScript("quiz-def", quiz)}`,
    },
  ];
  for (const r of RESULTS) out.push(resultPage(ctx, q, r, RESULTS));
  return out;
}
