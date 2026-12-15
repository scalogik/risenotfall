// Turns newsletter text into email HTML and plain text, in the site's design C colours.
// No tracking pixels, no click tracking: links go straight to our pages, tagged ?s=em so
// visits from email are counted like any other channel (anonymously).
//
// Body format (a small Markdown subset):
//   ## Heading
//   Paragraph text with **bold** and [a link](/guides/some-page).
//   - list item
//   [[Button text](/quiz/physical-or-mental)]
// Blank lines separate blocks. Links must go to risenotfall.com pages (relative paths are fine).

import { SITE, POSTAL_ADDRESS, PENDING_DAYS } from "./config.js";

const C = { bg: "#F5F5F0", ink: "#111111", soft: "#3B3B3B", blue: "#2B4BFF", lime: "#D4F25A" };
const HEAD = "font-family:'Arial Black',Arial,Helvetica,sans-serif;font-weight:900;text-transform:uppercase;color:#111111;";
const BODY = "font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:1.6;color:#111111;";

export const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/** Absolute URL for a link in an email; our own pages get ?s=em. */
export function emailUrl(href) {
  const u = new URL(href, SITE);
  if (u.origin === SITE && !u.pathname.startsWith("/api/") && !u.searchParams.has("s")) u.searchParams.set("s", "em");
  return u.toString();
}

/** Every link in a body, for the checks in scripts/newsletter-check.mjs. */
export function linksIn(body) {
  return [...String(body).matchAll(/\[([^\]]+)\]\(([^)\s]+)\)/g)].map((m) => m[2]);
}

function inlineHtml(text) {
  return esc(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => `<a href="${esc(emailUrl(h.replace(/&amp;/g, "&")))}" style="color:${C.blue};font-weight:700;">${t}</a>`);
}
const inlineText = (text) => text.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, t, h) => `${t} (${emailUrl(h)})`);

export function button(text, href) {
  return `<p style="margin:8px 0 24px;"><a href="${esc(href)}" style="display:inline-block;background:${C.blue};color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:700;text-decoration:none;padding:14px 24px;border-radius:999px;border:2px solid ${C.ink};">${esc(text)}</a></p>`;
}

export function renderBody(body) {
  const blocks = String(body).replace(/\r/g, "").trim().split(/\n\s*\n/);
  const html = [];
  const text = [];
  for (const raw of blocks) {
    const b = raw.trim();
    const btn = b.match(/^\[\[([^\]]+)\]\(([^)\s]+)\)\]$/);
    if (btn) {
      html.push(button(btn[1], emailUrl(btn[2])));
      text.push(`${btn[1]}: ${emailUrl(btn[2])}`);
    } else if (b.startsWith("## ")) {
      html.push(`<h2 style="${HEAD}font-size:20px;line-height:1.2;margin:28px 0 12px;">${inlineHtml(b.slice(3))}</h2>`);
      text.push(inlineText(b.slice(3)).toUpperCase());
    } else if (/^- /.test(b)) {
      const items = b.split(/\n(?=- )/).map((i) => i.replace(/^- /, "").replace(/\n/g, " "));
      html.push(`<ul style="margin:0 0 16px;padding-left:22px;">${items.map((i) => `<li style="margin:0 0 8px;">${inlineHtml(i)}</li>`).join("")}</ul>`);
      text.push(items.map((i) => `- ${inlineText(i)}`).join("\n"));
    } else {
      const p = b.replace(/\n/g, " ");
      html.push(`<p style="margin:0 0 16px;">${inlineHtml(p)}</p>`);
      text.push(inlineText(p));
    }
  }
  return { html: html.join("\n"), text: text.join("\n\n") };
}

function frame({ title, preview, content, footer }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="color-scheme" content="light">
<meta name="supported-color-schemes" content="light">
<title>${esc(title)}</title>
</head>
<body style="margin:0;padding:0;background:${C.bg};">
<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preview || "")}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:${C.bg};">
<tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;background:#ffffff;border:2px solid ${C.ink};border-radius:24px;">
<tr><td style="padding:24px 28px 0;">
<span style="${HEAD}font-size:18px;letter-spacing:0.02em;">Rise Not Fall</span>
<span style="display:inline-block;margin-left:8px;background:${C.lime};border:2px solid ${C.ink};border-radius:999px;padding:2px 10px;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;color:${C.ink};">Newsletter</span>
</td></tr>
<tr><td style="padding:20px 28px 12px;${BODY}">
${content}
</td></tr>
</table>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;">
<tr><td style="padding:20px 28px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.5;color:${C.soft};">
${footer}
</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`;
}

const DISCLAIMER = "General information, not medical advice. Prescription treatment requires a licensed clinician’s approval. Chest pain, or an erection lasting more than 4 hours, needs emergency care: call 911.";
const DISCLAIMER_TEXT = DISCLAIMER.replace(/’/g, "'");

/** The double opt-in email. Transactional: one message, no marketing content. */
export function confirmEmail({ token }) {
  const link = `${SITE}/api/confirm?t=${token}`;
  const subject = "Confirm your Rise Not Fall newsletter";
  const content = `<h1 style="${HEAD}font-size:28px;line-height:1.15;margin:0 0 16px;">One tap to confirm</h1>
<p style="margin:0 0 16px;">You asked for the Rise Not Fall newsletter. Tap the button to confirm it’s really you. We won’t send anything else until you do.</p>
${button("Yes, sign me up", link)}
<p style="margin:0 0 16px;font-size:14px;color:${C.soft};">Button not working? Copy this link into your browser:<br><a href="${esc(link)}" style="color:${C.blue};word-break:break-all;">${esc(link)}</a></p>`;
  const footer = `<p style="margin:0 0 8px;">Didn’t sign up? Someone may have typed your address by mistake. Just ignore this email: we’ll delete the address within ${PENDING_DAYS} days and you won’t hear from us.</p>
<p style="margin:0;">Rise Not Fall · <a href="${SITE}/privacy#newsletter" style="color:${C.soft};">How we handle your email</a></p>`;
  const text = `One tap to confirm

You asked for the Rise Not Fall newsletter. Open this link to confirm it's really you. We won't send anything else until you do.

${link}

Didn't sign up? Someone may have typed your address by mistake. Just ignore this email: we'll delete the address within ${PENDING_DAYS} days and you won't hear from us.

How we handle your email: ${SITE}/privacy#newsletter`;
  return { subject, html: frame({ title: subject, preview: "Tap to confirm. Nothing else arrives until you do.", content, footer }), text };
}

/** A newsletter issue for one subscriber. token is theirs (unsubscribe link). */
export function issueEmail(issue, { token, test = false, series }) {
  const unsub = `${SITE}/api/unsubscribe?t=${token}`;
  const body = renderBody(issue.body);
  const subject = (test ? "[TEST] " : "") + issue.subject;
  const address = POSTAL_ADDRESS || "[postal address missing: issues can’t be sent until it’s added]";
  const content = `<h1 style="${HEAD}font-size:28px;line-height:1.15;margin:0 0 16px;">${esc(issue.title || issue.subject)}</h1>\n${body.html}`;
  const seriesLine = series ? `Welcome email ${series.n} of ${series.of}. ` : "";
  const footer = `<p style="margin:0 0 8px;">${esc(DISCLAIMER)}</p>
<p style="margin:0 0 8px;">${seriesLine}You’re getting this because you signed up for the Rise Not Fall newsletter at risenotfall.com and confirmed your email. <a href="${esc(unsub)}" style="color:${C.soft};font-weight:700;">Unsubscribe</a> and we delete your address straight away.</p>
<p style="margin:0;">Rise Not Fall · ${esc(address)}</p>`;
  const text = `${(issue.title || issue.subject).toUpperCase()}

${body.text}

---
${DISCLAIMER_TEXT}

${seriesLine}You're getting this because you signed up for the Rise Not Fall newsletter at risenotfall.com and confirmed your email. Unsubscribe (deletes your address straight away): ${unsub}

Rise Not Fall · ${address.replace(/’/g, "'")}`;
  return {
    subject,
    html: frame({ title: subject, preview: issue.preview, content, footer }),
    text,
    // RFC 2369 + RFC 8058 one-click unsubscribe (required by Gmail and Yahoo for bulk senders).
    headers: [
      { Name: "List-Unsubscribe", Value: `<${unsub}>` },
      { Name: "List-Unsubscribe-Post", Value: "List-Unsubscribe=One-Click" },
    ],
  };
}
