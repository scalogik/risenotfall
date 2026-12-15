// Newsletter: double opt-in, sending through Amazon SES, one-click unsubscribe, bounce and complaint handling.
// Privacy (CLAUDE.md): never log email addresses or request bodies; unsubscribing, a hard bounce or a spam
// complaint deletes the subscriber row; unconfirmed signups are deleted after PENDING_DAYS.

import { AWS_REGION, BATCH, EVENTS_TOPIC, PENDING_DAYS, POSTAL_ADDRESS, RESEND_HOURS, SEGMENTS } from "./config.js";
import { ISSUES } from "./issues.js";
import { confirmEmail, issueEmail, esc } from "./render.js";
import { sendEmail, sesConfigured } from "./ses.js";
import { isSnsUrl, verifySns } from "./sns.js";

const TOKEN = /^[0-9a-f]{48}$/;
const TEST_TOKEN = "0".repeat(48); // used in test sends; matches no subscriber
const ago = (ms) => new Date(Date.now() - ms).toISOString();
const HOUR = 3600e3;

// ---------- pages shown by /api/confirm and /api/unsubscribe ----------
export function page(title, text, extra = "") {
  return new Response(
    `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${esc(title)} | Rise Not Fall</title><link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/assets/site.css"></head><body><main class="hero"><div class="wrap narrow"><h1>${esc(title)}</h1><p class="lead">${text}</p>${extra || `<p><a class="btn btn-blue" href="/">Back to Rise Not Fall</a></p>`}</div></main></body></html>`,
    { headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" } },
  );
}
const buttonForm = (action, label) =>
  `<form method="post" action="${esc(action)}"><button class="btn btn-blue" type="submit">${esc(label)}</button></form><p><a href="/">Back to Rise Not Fall</a></p>`;

// ---------- confirmation emails ----------
// Claims the row first, so the signup request and the cron can never both send it.
async function sendConfirmation(env, row) {
  const now = new Date().toISOString();
  const claim = await env.DB.prepare(
    `UPDATE subscribers SET confirm_sent_at = ?1
     WHERE id = ?2 AND status = 'pending' AND (confirm_sent_at IS NULL OR confirm_sent_at < ?3)`,
  ).bind(now, row.id, ago(RESEND_HOURS * HOUR)).run();
  if (!claim.meta || claim.meta.changes !== 1) return { ok: true, skipped: true };
  const r = await sendEmail(env, { to: row.email, ...confirmEmail({ token: row.token }), tag: "confirm" });
  if (r.ok) return r;
  // Retry later: release the claim. Final failure: leave the claim, so the row simply expires after PENDING_DAYS.
  if (r.retry) await env.DB.prepare("UPDATE subscribers SET confirm_sent_at = NULL WHERE id = ?1").bind(row.id).run();
  return r;
}

/** Runs after every signup (in the background, so the reply never reveals whether the address was already listed). */
export async function afterSignup(env, email) {
  if (!sesConfigured(env)) return; // signups wait as pending; the cron sends them once AWS is connected
  try {
    const row = await env.DB.prepare("SELECT id, email, token, status FROM subscribers WHERE email = ?1").bind(email).first();
    if (row && row.status === "pending") await sendConfirmation(env, row);
  } catch (e) {
    console.error("confirmation send failed", e.message);
  }
}

// ---------- /api/confirm ----------
async function findByToken(env, t) {
  return env.DB.prepare("SELECT id, status FROM subscribers WHERE token = ?1").bind(t).first();
}
const EXPIRED = `This link has expired or was already used to unsubscribe. You can <a href="/#newsletter">sign up again</a> any time.`;

export async function confirmGet(request, env, ctx, url) {
  const t = url.searchParams.get("t") || "";
  if (!TOKEN.test(t)) return page("Link not recognized", EXPIRED);
  const row = await findByToken(env, t).catch(() => null);
  if (!row) return page("Link not recognized", EXPIRED);
  if (row.status === "confirmed") return page("You’re already in", "Your subscription is confirmed. Nothing else to do.");
  // A button, not an automatic confirm: email security scanners open links, and only a person should say yes.
  return page("Confirm your newsletter", "Tap the button to start getting the Rise Not Fall newsletter.", buttonForm(`/api/confirm?t=${t}`, "Yes, confirm"));
}

export async function confirmPost(request, env, ctx, url) {
  const t = url.searchParams.get("t") || "";
  if (!TOKEN.test(t)) return page("Link not recognized", EXPIRED);
  try {
    const r = await env.DB.prepare(
      "UPDATE subscribers SET status = 'confirmed', confirmed_at = ?1 WHERE token = ?2 AND status = 'pending'",
    ).bind(new Date().toISOString(), t).run();
    if (r.meta.changes !== 1) {
      const row = await findByToken(env, t);
      if (!row) return page("Link not recognized", EXPIRED);
    }
  } catch (e) {
    console.error("confirm failed", e.message);
    return page("Something went wrong", "We couldn’t confirm that just now. Please try the link again in a minute.");
  }
  return page("You’re in", "Thanks for confirming. Our next email will be the newsletter itself. Every email has a one-click unsubscribe link.");
}

// ---------- /api/unsubscribe ----------
const UNSUB_BAD = "This unsubscribe link isn’t valid. Email <a href=\"mailto:contact@risenotfall.com\">contact@risenotfall.com</a> and we’ll remove you by hand.";

export async function unsubscribeGet(request, env, ctx, url) {
  const t = url.searchParams.get("t") || "";
  if (!TOKEN.test(t)) return page("Link not recognized", UNSUB_BAD);
  return page("Unsubscribe?", "Tap the button and we’ll delete your email address from our list straight away.", buttonForm(`/api/unsubscribe?t=${t}`, "Unsubscribe me"));
}

// Also the RFC 8058 one-click target: mail apps POST "List-Unsubscribe=One-Click" here.
export async function unsubscribePost(request, env, ctx, url) {
  const t = url.searchParams.get("t") || "";
  if (!TOKEN.test(t)) return page("Link not recognized", UNSUB_BAD);
  try {
    await env.DB.prepare("DELETE FROM subscribers WHERE token = ?1").bind(t).run();
  } catch (e) {
    console.error("unsubscribe failed", e.message);
    return page("Something went wrong", "We couldn’t process that just now. Try again, or email <a href=\"mailto:contact@risenotfall.com\">contact@risenotfall.com</a> and we’ll remove you by hand.");
  }
  return page("You’re unsubscribed", "Your email address has been deleted from our list. You won’t hear from us again.");
}

// ---------- /api/ses-events: bounces and complaints from SES, via SNS ----------
export async function sesEvents(request, env) {
  const ok = () => new Response(null, { status: 200, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
  const no = (status) => new Response(null, { status, headers: { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow" } });
  if (!/^\d{12}$/.test(env.AWS_ACCOUNT_ID || "")) return no(503);
  const raw = await request.text();
  if (raw.length > 256 * 1024) return no(413);
  let msg;
  try { msg = JSON.parse(raw); } catch { return no(400); }
  const topic = `arn:aws:sns:${AWS_REGION}:${env.AWS_ACCOUNT_ID}:${EVENTS_TOPIC}`;
  if (msg.TopicArn !== topic || !(await verifySns(msg))) return no(403);

  if (msg.Type === "SubscriptionConfirmation") {
    if (!isSnsUrl(msg.SubscribeURL)) return no(400);
    const r = await fetch(msg.SubscribeURL);
    console.log("SNS subscription confirmed", r.status);
    return r.ok ? ok() : no(502);
  }
  if (msg.Type !== "Notification") return ok();

  let m;
  try { m = JSON.parse(msg.Message); } catch { return ok(); }
  const type = m.eventType || m.notificationType;
  let recipients = [];
  if (type === "Bounce" && m.bounce && m.bounce.bounceType === "Permanent") recipients = m.bounce.bouncedRecipients || [];
  if (type === "Complaint" && m.complaint) recipients = m.complaint.complainedRecipients || [];
  for (const r of recipients) {
    const email = String((r && r.emailAddress) || "").trim().toLowerCase();
    if (!email || email.length > 254) continue;
    await env.DB.prepare("DELETE FROM subscribers WHERE email = ?1").bind(email).run();
  }
  if (recipients.length) console.log(`SES ${type}: removed ${recipients.length} address(es)`);
  return ok();
}

// ---------- the cron: confirmations backlog, then issues ----------
export async function runNewsletter(env) {
  // Unconfirmed signups whose confirmation email went out more than PENDING_DAYS ago.
  await env.DB.prepare("DELETE FROM subscribers WHERE status = 'pending' AND confirm_sent_at IS NOT NULL AND confirm_sent_at < ?1")
    .bind(ago(PENDING_DAYS * 24 * HOUR)).run();
  if (!sesConfigured(env)) {
    console.warn("newsletter: not sending, AWS_ACCESS_KEY_ID or AWS_SECRET_ACCESS_KEY is missing from the Worker's variables");
    return { status: "not_configured" };
  }

  let budget = BATCH;
  const report = { confirmations: 0, issues: {} };

  // 1. Confirmation emails not sent yet (signups from before AWS was connected, or a failed first try).
  const { results: waiting } = await env.DB.prepare(
    "SELECT id, email, token FROM subscribers WHERE status = 'pending' AND confirm_sent_at IS NULL ORDER BY id LIMIT ?1",
  ).bind(budget).all();
  for (const row of waiting) {
    const r = await sendConfirmation(env, row);
    budget--;
    if (r.ok && !r.skipped) report.confirmations++;
    // Stop confirmations for this run but still try issues: in the SES sandbox, confirmations to unverified
    // addresses fail while the owner's (verified) test address still works.
    if (!r.ok && r.retry) { report.confirmationsPaused = r.code || r.status; break; }
  }

  // 2. Issues that are due.
  const now = Date.now();
  for (const issue of ISSUES) {
    if (budget <= 0) break;
    if (!["test", "send"].includes(issue.status) || !(Date.parse(issue.sendAfter) <= now)) continue;
    const run = (mode) => env.DB.prepare("SELECT last_id, finished_at FROM newsletter_runs WHERE issue = ?1 AND mode = ?2").bind(issue.id, mode).first();

    const test = await run("test");
    if (issue.status === "send" && (!test || !test.finished_at)) {
      // Safety: the list only gets an issue whose test the owner has already received (status "test" deployed first).
      console.error(`issue ${issue.id}: set to "send" but its test was never sent. Deploy it with status "test" first.`);
      continue;
    }
    if (issue.status === "test") {
      if (test && test.finished_at) continue;
      if (!env.NEWSLETTER_TEST_TO) { console.error(`issue ${issue.id}: NEWSLETTER_TEST_TO not set, so no test (and no send)`); continue; }
      const r = await sendEmail(env, { to: env.NEWSLETTER_TEST_TO, ...issueEmail(issue, { token: TEST_TOKEN, test: true }), tag: "test" });
      budget--;
      if (!r.ok) { if (r.retry) return { ...report, stopped: r.code || r.status }; continue; }
      const t = new Date().toISOString();
      await env.DB.prepare(
        `INSERT INTO newsletter_runs (issue, mode, last_id, sent, failed, started_at, finished_at) VALUES (?1, 'test', 0, 1, 0, ?2, ?2)
         ON CONFLICT (issue, mode) DO UPDATE SET sent = sent + 1, finished_at = ?2`,
      ).bind(issue.id, t).run();
      report.issues[issue.id] = "test sent";
      continue;
    }
    if (!POSTAL_ADDRESS) { console.error(`issue ${issue.id}: POSTAL_ADDRESS is empty in src/newsletter/config.js, not sending`); continue; }

    let live = await run("send");
    if (live && live.finished_at) continue;
    if (!live) {
      await env.DB.prepare("INSERT OR IGNORE INTO newsletter_runs (issue, mode, last_id, sent, failed, started_at) VALUES (?1, 'send', 0, 0, 0, ?2)")
        .bind(issue.id, new Date().toISOString()).run();
      live = { last_id: 0 };
    }
    const segments = issue.segments.includes("all") ? SEGMENTS : issue.segments;
    const { results: batch } = await env.DB.prepare(
      `SELECT id, email, token FROM subscribers
       WHERE status = 'confirmed' AND id > ?1 AND segment IN (SELECT value FROM json_each(?2))
       ORDER BY id LIMIT ?3`,
    ).bind(live.last_id, JSON.stringify(segments), budget).all();

    let sent = 0;
    let failedInRow = 0;
    for (const s of batch) {
      const r = await sendEmail(env, { to: s.email, ...issueEmail(issue, { token: s.token }), tag: "issue" });
      budget--;
      failedInRow = r.ok ? 0 : failedInRow + 1;
      // Several final failures in a row point at a problem with the issue, not the addresses: pause, don't skip people.
      if (!r.ok && (r.retry || failedInRow >= 3))
        return { ...report, issues: { ...report.issues, [issue.id]: `${sent} sent, paused` }, stopped: r.code || r.status };
      await env.DB.prepare(`UPDATE newsletter_runs SET last_id = ?1, sent = sent + ?2, failed = failed + ?3 WHERE issue = ?4 AND mode = 'send'`)
        .bind(s.id, r.ok ? 1 : 0, r.ok ? 0 : 1, issue.id).run();
      if (r.ok) sent++;
    }
    if (budget > 0) {
      // Fewer than a full batch left: everyone in these segments has had it.
      await env.DB.prepare("UPDATE newsletter_runs SET finished_at = ?1 WHERE issue = ?2 AND mode = 'send'").bind(new Date().toISOString(), issue.id).run();
      report.issues[issue.id] = `${sent} sent, finished`;
    } else report.issues[issue.id] = `${sent} sent, continuing`;
  }
  return report;
}
