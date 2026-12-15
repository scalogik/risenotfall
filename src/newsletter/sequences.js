// Welcome chains: each confirmed subscriber gets the chain for the list they joined, one email at a time.
// The list comes from the signup form's page (or the person's own choice on the Physical or mental? quiz),
// never from quiz answers.
//
// Per email:
//   id         unique across chains and issues, never reused (it keys the test record)
//   status     "draft" (nothing sent) → "test" (one copy to NEWSLETTER_TEST_TO) → "send" (live, in a later deploy)
//   afterDays  days after the previous email (the first goes out on confirmation)
//   subject    discreet: it shows in phone notifications, so no medical words
// Subscribers who reach an email that isn't live yet wait there and get it once it is.
// Content rules (scripts/newsletter-check.mjs): links only to our own pages, never /go/ offers or other sites.
// Facts here match the sourced quiz pages they link to; keep them in step.

export const SEQUENCES = {
  // ---------------------------------------------------------------- General: homepage, comparisons, match quiz
  general: [
    {
      id: "welcome-general-1",
      status: "send",
      afterDays: 0,
      subject: "Straight answers, no awkwardness",
      title: "Welcome to Rise Not Fall",
      preview: "What you’ll get from us, and three good places to start.",
      body: `Thanks for confirming. Here’s the deal: short emails, plain language, no shame. We write about erections, confidence and the services that treat ED, and we tell you how we earn money every time it matters.

Over the next two weeks you’ll get five of these. After that, just the occasional newsletter.

## Start here

- Not sure what’s going on? The [Physical or mental? quiz](/quiz/physical-or-mental) takes about two minutes and your answers stay on your phone.
- Nerves getting in the way? [Beat the nerves](/quiz/performance-anxiety) gives you practical techniques straight away.
- Comparing services? Our [side-by-side comparison](/compare) shows prices with the date we last checked them, and [how we rank](/how-we-rank) explains the scoring.

## One thing worth knowing

ED is common and very treatable. If it came on gradually and happens every time, it’s worth a check-up with a doctor, because it can be an early sign of a heart or blood-sugar problem that’s easier to deal with early.

[[Take the 2-minute quiz](/quiz/physical-or-mental)]

Reply to this email any time. A real person reads it.`,
    },
    {
      id: "welcome-general-2",
      status: "send",
      afterDays: 2,
      subject: "Body, head, or both?",
      title: "Body, head, or both?",
      preview: "Why the answer changes what you should do first.",
      body: `Erections need a few things to work together: healthy blood vessels, nerves, hormones, and a head that isn’t busy worrying. When things stop cooperating, the cause is usually physical, mental, or a mix of both. The mix is very common.

It matters because the first step is different.

## Clues that point to your head

- It works fine on your own, or you wake up with erections.
- It started fairly suddenly, maybe after one bad night.
- It’s worse in certain situations: a new partner, a stressful week, a few drinks.

## Clues that point to your body

- It happens in most situations, including on your own.
- Morning erections have become rare.
- It crept in gradually.
- You have diabetes, high blood pressure or heart problems, you smoke, or you take medicines known to affect erections.

And you’re far from alone if you’re young: in one clinic study, about 1 in 4 men seeking help for new ED were 40 or younger.

The quiz puts these clues together for you. It’s not a diagnosis, but it’s a good way to know where to start.

[[Take the Physical or mental? quiz](/quiz/physical-or-mental)]`,
    },
    {
      id: "welcome-general-3",
      status: "send",
      afterDays: 3,
      subject: "What you’re actually paying for",
      title: "Brand, generic or blend?",
      preview: "Three kinds of product, and the difference that matters.",
      body: `Online services sell three quite different things, and their pages don’t always make it obvious which one you’re getting.

## The three kinds

- **Brand names** like Viagra and Cialis. The originals, usually the priciest.
- **FDA-approved generics.** Sildenafil and tadalafil, the same active ingredients, held to the same standards as the brands. Usually much cheaper.
- **Compounded products.** A pharmacy mixes them, sometimes with several active ingredients in one chew or under-the-tongue dose. They are not FDA-approved, and the FDA doesn’t review them for safety or effectiveness before they’re sold.

Compounded doesn’t automatically mean bad, but you should know which one you’re buying. That’s why we label every product on our [comparison page](/compare), alongside per-dose prices and the date we last checked them.

## How we rank

Rankings come from fit: dosing, format, budget and what matters to you. Commission never changes the order. The full method is on [how we rank](/how-we-rank).

[[Find the service that fits me](/quiz/find-your-match)]`,
    },
    {
      id: "welcome-general-4",
      status: "send",
      afterDays: 4,
      subject: "When a check-up should come first",
      title: "When a check-up should come first",
      preview: "Three signs it’s worth seeing a doctor before anything else.",
      body: `Online services are convenient, private and often cheaper. But there are times when it’s worth seeing your own doctor first, or at least alongside.

## Book a check-up if

- It came on gradually and happens most of the time, including on your own.
- You have diabetes, high blood pressure or heart problems, or you smoke or carry extra weight.
- You take medicines like antidepressants or blood-pressure tablets. Don’t stop a prescribed medicine on your own: ask the prescriber whether there’s an alternative.

## Why it matters

The blood vessels involved in erections are small, so trouble can show up there before it shows up anywhere else. The American Urological Association calls ED a risk marker for heart disease and says it can come years before a heart problem does. A simple check of blood pressure, blood sugar and cholesterol is a small price for catching something early.

## Get help straight away

Chest pain during or after sex, or an erection lasting more than 4 hours, needs emergency care. Call 911.

More on this in the [Flow Check result](/quiz/physical-or-mental/flow-check), including what usually helps.`,
    },
    {
      id: "welcome-general-5",
      status: "send",
      afterDays: 5,
      subject: "The most fixable part",
      title: "When your head gets in the way",
      preview: "If your body’s fine but your nerves aren’t, start here.",
      body: `Last one in this welcome series, and it’s about the part men talk about least: nerves.

Worrying about how you’ll perform is one of the most common sexual problems there is. It usually runs in a loop: you worry it won’t work, you start checking whether it’s working, the checking pulls you out of the moment, and arousal drops. That gives you the next thing to worry about.

## Three things that help

- **Notice the check.** When “is it working?” pops up, name it (“checking again”) and put your attention back on one sensation: touch, warmth, breathing.
- **Lower the stakes.** Sex doesn’t have to mean penetration every time. Taking that off the table for a while often brings confidence back on its own.
- **Slow down.** Longer foreplay, slower breathing, fewer drinks. Rushing keeps you in your head.

The [Beat the nerves quiz](/quiz/performance-anxiety) works out which kind of nerves you have, with three techniques for each.

[[Find my anxiety type](/quiz/performance-anxiety)]

That’s the welcome series. From here on you’ll get our occasional newsletter, and you can reply to any email. A real person reads them.`,
    },
  ],

  // ---------------------------------------------------------------- Confidence: the 7-day confidence reset
  confidence: [
    {
      id: "welcome-confidence-1",
      status: "send",
      afterDays: 0,
      subject: "Your 7-day reset starts now",
      title: "Welcome to the reset",
      preview: "One small practice every day or two. No pills, no pressure.",
      body: `Thanks for signing up. First, the thing most men need to hear: nerves getting in the way of sex is one of the most common sexual problems there is. It doesn’t mean anything is broken, and it’s very fixable.

Over the next 7 days you’ll get five short emails, each with one small practice. None of them needs a prescription or a big conversation. Just a few minutes of attention.

## Today: notice the loop

Anxiety in bed usually runs in a loop. You worry it won’t work. You start checking whether it’s working. The checking pulls you out of the moment, arousal drops, and that gives you the next thing to worry about.

You don’t have to fix anything today. Just notice when the loop starts. A thought like “is it working?” or “what if it happens again?” is the loop starting. Quietly naming it to yourself (“there’s the loop”) is the first step out of it.

## Know your type

The loop looks a little different for everyone. If you haven’t yet, the [Beat the nerves quiz](/quiz/performance-anxiety) shows which type of nerves you have, with three techniques for each. Your answers stay on your phone.

[[Find my anxiety type](/quiz/performance-anxiety)]

Next: one minute of breathing that calms the stress response.`,
    },
    {
      id: "welcome-confidence-2",
      status: "send",
      afterDays: 1,
      subject: "Breathe out longer",
      title: "Day 2: breathe out longer",
      preview: "A one-minute practice to settle the stress that fights arousal.",
      body: `Stress and arousal pull in opposite directions. When your body is in alarm mode (racing heart, shallow breath, tight shoulders), arousal has a hard time getting going. You can’t argue yourself out of alarm mode, but you can breathe your way down from it.

## Today’s practice

Breathe in for a count of four, then out for a count of six. Keep it gentle. Do it for one minute.

Do it twice today, at times that have nothing to do with sex: in a queue, before a meeting, in bed before sleep. Practising when you’re calm is what makes it available when you’re nervous.

## Then use it

Before and during intimacy, when you notice the loop starting, take three of those slow breaths. The longer out-breath helps many people settle the stress that fights arousal.

If pressure is the main thing getting to you, from yourself or a partner, the [Pressure Cooker result](/quiz/performance-anxiety/pressure-cooker) has more on turning the heat down.

Next: why watching yourself is the thing that switches arousal off.`,
    },
    {
      id: "welcome-confidence-3",
      status: "send",
      afterDays: 2,
      subject: "Stop watching, start feeling",
      title: "Day 3: leave the spectator seat",
      preview: "Why checking how it’s going backfires, and what to do instead.",
      body: `Sex therapists have a name for watching yourself during sex: “spectatoring”. You step outside the moment to monitor how you’re doing. It’s one of the most common forms of performance anxiety.

The trouble is that arousal needs your attention on what you’re feeling. When your attention moves to checking, arousal drops. That gives you something to worry about, which pulls your attention further away.

## Today’s practice

Pick one ordinary moment today: a shower, a hug, holding a warm mug. For thirty seconds, put all your attention on one sensation. Warmth, pressure, texture. When your mind wanders, notice it and come back. That’s the whole exercise.

It sounds too simple. It’s not. Coming back to sensation, again and again, is the exact skill that gets you out of your head in bed. Every rep counts.

## In the moment

When you catch yourself checking, don’t fight the thought. Name it (“checking again”), then go back to one sensation: their skin, your breathing, warmth. You’ll drift again. That’s normal. Come back again.

More in the [Spectator result](/quiz/performance-anxiety/spectator).`,
    },
    {
      id: "welcome-confidence-4",
      status: "send",
      afterDays: 2,
      subject: "Take the test off the table",
      title: "Day 5: take the test off the table",
      preview: "The pressure-free approach sex therapists use.",
      body: `If sex means a perfect erection and a long finish every time, then every time is a test. And tests make people nervous.

## Today’s practice: change what counts

Sex therapists use an approach called sensate focus. You and your partner take turns touching, with penetration off the table for a while. With nothing to achieve, there’s nothing to watch, and your body can do its own thing.

If you have a partner, try saying something simple:

“I put a lot of pressure on myself and it gets in the way. Can we slow things down for a bit, no goal, just enjoying each other?”

Many partners are relieved to hear it. Once it’s said out loud, it loses a lot of its power.

If you’re single or dating, the same idea works: let the first few times with someone new be about getting comfortable, not a big performance. The [New-Partner Nerves result](/quiz/performance-anxiety/new-partner-nerves) has more.

One more thing: keep the drinks to one or two. A drink can settle nerves, but more than a couple dulls arousal.`,
    },
    {
      id: "welcome-confidence-5",
      status: "send",
      afterDays: 2,
      subject: "One week in",
      title: "Day 7: keep what works",
      preview: "What progress really looks like, and when to get more help.",
      body: `That’s a week. Here’s everything in one place:

- **Notice the loop.** Name it when it starts.
- **Breathe out longer.** In for four, out for six.
- **Come back to sensation.** Every time you catch yourself checking.
- **Take the test off the table.** Pleasure and closeness, not performance.

## What progress looks like

Not perfection. Progress is the loop starting less often, and you getting back out of it faster. A bad night will still happen now and then, to everyone. If one bad night tends to set off the next, the [Bad-Night Loop result](/quiz/performance-anxiety/bad-night-loop) is for you.

## When to get more help

- If things haven’t eased within a few months, a sex therapist or a therapist who uses CBT can help a lot.
- If erections are also weaker on your own or in the morning, check the physical side with the [Physical or mental? quiz](/quiz/physical-or-mental).
- If you feel anxious or low most of the time, not just about sex, talk to a doctor. General anxiety and depression are treatable, and treating them often helps in bed too.

Some men also use an as-needed tablet for a while as a safety net while they work on the head side. That’s a decision for a licensed clinician. If you’re curious, our [comparison](/compare) lays out the options honestly.

From here on you’ll get our occasional newsletter. Reply any time. A real person reads it.`,
    },
  ],

  // ---------------------------------------------------------------- Performance: the performance playbook
  performance: [
    {
      id: "welcome-performance-1",
      status: "send",
      afterDays: 0,
      subject: "Your playbook, part 1",
      title: "Welcome to the playbook",
      preview: "Five short emails: what works, what’s hype, and what’s worth paying for.",
      body: `Thanks for signing up. Over the next 10 days you’ll get five short emails:

- Lasting longer, without a prescription.
- Timing: how the two common medicines really differ.
- The premium stuff: what you’re paying for.
- The head side, which is the most fixable part.

## Part 1: the foundation

Before anything you can buy, the everyday stuff makes a real difference. Sleep, alcohol, smoking and how active you are all affect erections. The quickest wins for most men:

- **Keep it to one or two drinks.** More than that dulls arousal.
- **Move.** Anything that’s good for your heart is good for blood flow.
- **Sleep.** Being worn out is behind plenty of off nights.
- **Phone away.** Distraction is the enemy of being present.

## Your profile

Your result page has the details for your type. Lost it? Here they are: [Sprinter](/quiz/performance/sprinter), [Weekend Warrior](/quiz/performance/weekend-warrior), [Daily Driver](/quiz/performance/daily-driver), [Maximizer](/quiz/performance/maximizer), [Overthinker](/quiz/performance/overthinker).

[[Retake the 90-second quiz](/quiz/performance)]

Next: lasting longer.`,
    },
    {
      id: "welcome-performance-2",
      status: "send",
      afterDays: 2,
      subject: "More time, no prescription",
      title: "Part 2: lasting longer",
      preview: "Two techniques that train control, and when to talk to someone.",
      body: `Finishing sooner than you’d like is extremely common, and most of the time it’s not a medical problem at all. The good news: control is trainable, and you can start without a prescription.

## Stop-start

Get close, stop all stimulation until the urge fades, then carry on. Repeat a few times. It trains you to recognise the point of no return before you reach it. You can practise on your own first.

The **squeeze technique** works the same way: when you’re close, press just below the head for a few seconds until the urge passes.

## Train your pelvic floor

These are the muscles you’d use to stop peeing midstream. A systematic review found pelvic floor training helped men with early ejaculation, though no single routine has been shown to be best. Try a few sets of 10 slow squeezes a day.

## Slow the pace and breathe

Rushed, shallow breathing speeds things up. Slower, deeper breaths and changing position when you’re close both buy time. And say it out loud: sex doesn’t have to end when you finish. That takes a lot of the pressure off.

## When it’s worth talking to someone

Doctors only call it premature ejaculation when it’s consistent, you feel you have little control, and it bothers you or your partner. The American Urological Association’s guideline puts the line at around two minutes or less, every time or nearly every time. If techniques aren’t enough, a clinician can discuss prescription options, which are used off-label.

More in the [Sprinter profile](/quiz/performance/sprinter).`,
    },
    {
      id: "welcome-performance-3",
      status: "send",
      afterDays: 2,
      subject: "One hour or 36?",
      title: "Part 3: timing",
      preview: "The real difference between the two common options.",
      body: `There are two common prescription options, and the biggest difference between them is timing.

- **Sildenafil** (the active ingredient in Viagra) is usually taken about an hour before sex, and its effect lasts a few hours.
- **Tadalafil** (the active ingredient in Cialis) can improve erections for up to 36 hours after a dose, according to its FDA label. One dose on Friday can cover the weekend.
- **Daily tadalafil** is a low dose (usually 2.5 or 5 mg, per the FDA label) taken every day, for men who’d rather not think about timing at all. It takes about a week to build up.

Neither one works on its own: you still need to be aroused. They make it easier for blood flow to do its job when you are.

## Worth knowing

- Generic sildenafil and tadalafil are FDA-approved and usually far cheaper than the brands.
- Never combine them with nitrates or poppers, and go easy on alcohol.
- Both are prescription medicines. A licensed clinician checks your health and other medicines first.

Spontaneous? Read the [Weekend Warrior profile](/quiz/performance/weekend-warrior). Most days? The [Daily Driver profile](/quiz/performance/daily-driver). Prices for both are on our [comparison](/compare).`,
    },
    {
      id: "welcome-performance-4",
      status: "send",
      afterDays: 3,
      subject: "Stronger isn’t always better",
      title: "Part 4: the premium stuff",
      preview: "What the premium blends are, and what to ask before you pay for one.",
      body: `If you’ve scrolled any of the services, you’ve seen the premium options: blends that put sildenafil and tadalafil together, sometimes with extras, in a chew or a dose that dissolves under your tongue. They’re marketed as the strongest and fastest.

## What to know first

- **They’re compounded.** A pharmacy mixes them, and the FDA doesn’t review compounded drugs for safety, effectiveness or quality before they’re sold.
- **The extras have less evidence.** Sildenafil and tadalafil are among the most studied medicines there are. The add-ons have far less evidence for ED, and the blends haven’t been through the large trials the standard tablets have.
- **Stronger isn’t always better.** For many men, the right dose of a single standard tablet does the job.

## Three questions to ask the clinician

- What exactly is in it, and is it compounded?
- Why this over a standard FDA-approved generic?
- How does it fit with my other medicines?

None of this means a blend is wrong for you. It means you should choose it knowing what it is. We label every product as generic, brand or compounded on our [comparison](/compare), and the [Maximizer profile](/quiz/performance/maximizer) goes deeper.`,
    },
    {
      id: "welcome-performance-5",
      status: "send",
      afterDays: 3,
      subject: "The upgrade nobody sells",
      title: "Part 5: the head side",
      preview: "Confidence is the most fixable part. Here’s where to start.",
      body: `Last part, and the one no service can ship to your door: confidence.

Worrying about how you’ll perform is one of the most common sexual complaints there is, and it’s not a sign anything is physically wrong. The worry itself gets in the way. It pulls your attention away from what you’re feeling and onto how you’re doing, and arousal drops.

## What helps

- **Focus on sensation, not function.** When you notice yourself checking how it’s going, bring your attention back to touch and breathing.
- **Lower the stakes.** Sex doesn’t have to mean penetration every time. Taking that off the table for a while often brings confidence back on its own.
- **Cut the distractions.** Phone away, fewer drinks, more time.

The [Beat the nerves quiz](/quiz/performance-anxiety) works out what kind of nerves you have, with three techniques for each.

[[Find my anxiety type](/quiz/performance-anxiety)]

That’s the playbook. From here on you’ll get our occasional newsletter. Reply to any email. A real person reads it.`,
    },
  ],

  // ---------------------------------------------------------------- Straight Talk: what to ask your doctor
  "straight-talk": [
    {
      id: "welcome-straight-talk-1",
      status: "send",
      afterDays: 0,
      subject: "A straight answer to start",
      title: "Welcome to Straight Talk",
      preview: "It’s common, it’s treatable, and here’s the smart first move.",
      body: `Thanks for signing up. If things haven’t been working the way they used to, you’re in very large company. ED is common, it gets more common with age, and it’s very treatable.

Over the next two weeks you’ll get five short emails to help you get it sorted: why a check-up matters, how to bring it up, what to ask, what treatment looks like, and where online services fit in.

## Today: think of it as a warning light

Erections depend on healthy blood vessels and nerves. The arteries involved are small, so trouble can show up there before it shows up anywhere else. That’s why the American Urological Association calls ED a risk marker for heart disease, and says it can come years before a heart problem does.

So the smartest first move isn’t a pill. It’s a check-up, even if you plan to use an online service for treatment. Blood pressure, blood sugar and cholesterol are simple to check and worth catching early.

The [Flow Check result](/quiz/physical-or-mental/flow-check) explains this in more detail, with sources.

Next: how to bring it up with a doctor without it being awkward.`,
    },
    {
      id: "welcome-straight-talk-2",
      status: "send",
      afterDays: 2,
      subject: "Making the appointment easier",
      title: "How to bring it up",
      preview: "What to say when you book, and in the room.",
      body: `Doctors hear about this all the time. To them it’s a routine health question, like blood pressure or sleep. The hardest part is the first sentence, so here it is.

## When you book

You don’t have to explain anything. “A general check-up” or “a men’s health check” is enough.

## In the room

Say it early, before the appointment runs out of time:

“I’ve been having trouble with erections for about [how long], and I’d like to get it checked.”

That’s it. From there, the doctor will lead.

## Have these answers ready

- When did it start, and did it come on suddenly or gradually?
- Does it happen every time, or only in some situations?
- Do you still get erections in the morning or on your own?
- Every medicine and supplement you take, including over-the-counter ones.
- How much you drink, and whether you smoke.

A quick note on your phone is plenty.

Next: the questions worth asking, all in one list.`,
    },
    {
      id: "welcome-straight-talk-3",
      status: "send",
      afterDays: 3,
      subject: "Your checklist for the appointment",
      title: "What to ask your doctor",
      preview: "Seven questions worth asking, in one place.",
      body: `Screenshot this one, or keep it handy for your appointment.

## Seven questions to ask

- What might be causing it in my case: physical, mental, or both?
- Should we check my blood pressure, blood sugar and cholesterol?
- Should my testosterone be checked?
- Could any of my medicines be playing a part, and is there an alternative?
- Is my heart healthy enough for sex and for ED medicines?
- Which treatment would you suggest first, and why?
- Would it help to see a urologist or a sex therapist?

## One rule worth repeating

Don’t stop a prescribed medicine on your own, even if you suspect it. Ask the prescriber about an alternative. And tell any clinician if you take nitrates for chest pain: ED medicines must never be combined with them.

Not sure if your situation is more physical or more mental? The [Physical or mental? quiz](/quiz/physical-or-mental) takes two minutes and gives you something concrete to bring to the appointment.`,
    },
    {
      id: "welcome-straight-talk-4",
      status: "send",
      afterDays: 3,
      subject: "What treatment actually looks like",
      title: "The options, plainly",
      preview: "From everyday changes to tablets, and what comes after.",
      body: `There’s a lot of noise online. Here’s the plain version of what treatment usually looks like.

## Everyday changes

More activity, a healthier weight, less alcohol, no smoking and better sleep can all help erections. They help your heart too, which is the point if ED was your warning light.

## Tablets

Most men start with one of two prescription tablets:

- **Sildenafil** (the active ingredient in Viagra), taken about an hour before sex, lasting a few hours.
- **Tadalafil** (the active ingredient in Cialis), which can work for up to 36 hours per its FDA label, or as a low dose every day.

Generic versions of both are FDA-approved and usually far cheaper than the brands. Neither works on its own: you still need to be aroused.

## If tablets aren’t enough

A urologist has other treatments that work for many men when tablets don’t. Ask about them; you don’t have to settle.

## The head side

If worry has crept in on top of a physical cause, which is very common, working on it helps too. The [Mixed Signals result](/quiz/physical-or-mental/mixed-signals) explains how the two feed each other.

Never combine ED medicines with nitrates or poppers.`,
    },
    {
      id: "welcome-straight-talk-5",
      status: "send",
      afterDays: 4,
      subject: "In person or online?",
      title: "In person, online, or both",
      preview: "How online services fit in, and what they can’t do.",
      body: `Last one in this series: where online services fit in.

## What they do well

You fill in a health questionnaire, a licensed clinician reviews it and decides whether a prescription is right for you, and the medicine is delivered to your door. It’s private and quick, and generic options can be inexpensive.

## What they can’t do

They can’t take your blood pressure, examine you or run blood tests. If your ED came on gradually or you have health factors like diabetes, high blood pressure or heart problems, see your own doctor first, or at least alongside.

## Choosing one

Our [comparison](/compare) shows every service side by side, with per-dose prices, the date we last checked them, and whether each product is generic, brand or compounded. [How we rank](/how-we-rank) explains the scoring. Commission never changes the order.

[[Find the service that fits me](/quiz/find-your-match)]

That’s the series. From here on you’ll get our occasional newsletter. Reply to any email. A real person reads it.`,
    },
  ],
};
