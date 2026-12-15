// Newsletter issues. Each push to main deploys, and the Worker's minute-by-minute cron sends what's due.
//
// status:
//   "draft"  nothing is sent.
//   "test"   sent once to NEWSLETTER_TEST_TO (the owner), subject starting [TEST], from sendAfter on.
//   "send"   sent to every confirmed subscriber in `segments`, from sendAfter on, 20 a minute.
//            Only if an earlier deploy with status "test" already delivered the test, and only with
//            POSTAL_ADDRESS set. So: deploy "test", check your inbox, then deploy "send".
// Each subscriber gets an issue at most once. Never reuse an id; to fix a sent issue, write a new one.
//
// segments: any of "general", "performance", "confidence", "straight-talk", or ["all"].
// Content rule (docs/plan.md): educational, links to our own pages, never straight to offers or /go/ links.
// `node scripts/newsletter-check.mjs` enforces the rules; `--preview <id>` writes the email to a file.

export const ISSUES = [
  {
    // Superseded by the General welcome chain (welcome-general-1 in sequences.js). Kept as a draft: ids are never reused.
    id: "2026-12-welcome",
    status: "draft",
    sendAfter: "2026-12-15T14:00:00Z",
    segments: ["all"],
    subject: "Straight answers, no awkwardness",
    title: "Welcome to Rise Not Fall",
    preview: "What you’ll get from us, and the three things worth doing first.",
    body: `Thanks for confirming. Here’s the deal: short emails, plain language, no shame. We write about erections, confidence and the services that treat ED, and we tell you how we earn money every time it matters.

## Start here

- Not sure what’s going on? The [Physical or mental? quiz](/quiz/physical-or-mental) takes about two minutes and your answers stay on your phone.
- Nerves getting in the way? [Beat the nerves](/quiz/performance-anxiety) gives you practical techniques straight away.
- Comparing services? Our [side-by-side comparison](/compare) shows prices with the date we last checked them, and [how we rank](/how-we-rank) explains the scoring.

## One thing worth knowing

ED is common and very treatable. If it came on gradually and happens every time, it’s worth a check-up with a doctor, because it can be an early sign of a heart or blood-sugar problem that’s easier to deal with early.

[[Take the 2-minute quiz](/quiz/physical-or-mental)]

Reply to this email any time. A real person reads it.`,
  },
];
