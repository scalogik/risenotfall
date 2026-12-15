#!/usr/bin/env node
// Checks newsletter issues (src/newsletter/issues.js) before deploy. Runs in the Cloudflare build command,
// so a broken issue blocks the deploy instead of going out.
//
//   node scripts/newsletter-check.mjs                 check every issue
//   node scripts/newsletter-check.mjs --preview <id>  also write .newsletter-preview/<id>.html and .txt
//
// Rules: ids unique and never reused; known status and segments; valid sendAfter; subject and preview text
// present; links only to pages that exist on risenotfall.com, never /go/ offers or /api/ (plan: emails
// link to our pages, not straight to offers); "send" needs POSTAL_ADDRESS (CAN-SPAM).

import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ISSUES } from "../src/newsletter/issues.js";
import { SEQUENCES } from "../src/newsletter/sequences.js";
import { POSTAL_ADDRESS, SEGMENTS, SITE } from "../src/newsletter/config.js";
import { issueEmail, confirmEmail, linksIn } from "../src/newsletter/render.js";

const errors = [];
const warnings = [];
const seen = new Set();

function pageExists(path) {
  const p = path.replace(/\/$/, "") || "/";
  if (p === "/") return existsSync("public/index.html");
  return existsSync(join("public", `${p}.html`)) || existsSync(join("public", p, "index.html")) || existsSync(join("public", p));
}

// Words that must not appear in a subject or preview line: they show in phone notifications.
const NOT_DISCREET = /\b(ED|erect\w*|penis|impoten\w*|viagra|cialis|sildenafil|tadalafil|ejaculat\w*|porn\w*|libido)\b/i;

function checkContent(where, item) {
  if (!item.subject || item.subject.length > 90) errors.push(`${where}: subject is required, at most 90 characters`);
  if (!item.preview) warnings.push(`${where}: no preview text (the grey line inboxes show after the subject)`);
  for (const [k, v] of [["subject", item.subject], ["preview", item.preview]])
    if (v && NOT_DISCREET.test(v)) errors.push(`${where}: ${k} "${v}" isn't discreet (it shows in phone notifications)`);
  if (!item.body || item.body.trim().length < 80) errors.push(`${where}: body is missing or too short`);
  if (!["draft", "test", "send"].includes(item.status)) errors.push(`${where}: status must be draft, test or send`);
  if (!/^[a-z0-9-]{3,60}$/.test(item.id || "")) errors.push(`${where}: id must be 3-60 lowercase letters, digits or hyphens`);
  if (seen.has(item.id)) errors.push(`${where}: duplicate id (ids are shared by issues and welcome chains, and never reused)`);
  seen.add(item.id);
  if (item.status === "send" && !POSTAL_ADDRESS) errors.push(`${where}: status "send" needs POSTAL_ADDRESS in src/newsletter/config.js (US law requires it in every newsletter email)`);
  for (const href of linksIn(item.body || "")) {
    let u;
    try { u = new URL(href, SITE); } catch { errors.push(`${where}: bad link ${href}`); continue; }
    if (u.origin !== SITE) { errors.push(`${where}: link ${href} leaves risenotfall.com. Emails link to our own pages.`); continue; }
    if (u.pathname.startsWith("/go/")) { errors.push(`${where}: link ${href} goes straight to an offer. Link to the page that explains it instead.`); continue; }
    if (u.pathname.startsWith("/api/")) { errors.push(`${where}: link ${href} points at the API`); continue; }
    if (!pageExists(u.pathname)) errors.push(`${where}: link ${href} points to a page that doesn't exist`);
  }
  if (/\]\(\s*(javascript|data):/i.test(item.body || "")) errors.push(`${where}: unsafe link`);
}

for (const [i, issue] of ISSUES.entries()) {
  const where = `issue ${issue.id || `#${i + 1}`}`;
  checkContent(where, issue);
  if (!issue.sendAfter || Number.isNaN(Date.parse(issue.sendAfter)) || !/Z$|[+-]\d\d:\d\d$/.test(issue.sendAfter))
    errors.push(`${where}: sendAfter must be an ISO time with a zone, e.g. 2026-12-21T16:00:00Z`);
  const segs = issue.segments;
  if (!Array.isArray(segs) || !segs.length || !(segs.join() === "all" || segs.every((x) => SEGMENTS.includes(x))))
    errors.push(`${where}: segments must be ["all"] or a list from ${SEGMENTS.join(", ")}`);
}

for (const [segment, emails] of Object.entries(SEQUENCES)) {
  if (!SEGMENTS.includes(segment)) errors.push(`welcome chain "${segment}": not a list (${SEGMENTS.join(", ")})`);
  if (!Array.isArray(emails) || !emails.length) { errors.push(`welcome chain "${segment}": no emails`); continue; }
  emails.forEach((e, i) => {
    const where = `welcome chain ${segment} email ${i + 1} (${e.id})`;
    checkContent(where, e);
    if (!Number.isFinite(e.afterDays) || e.afterDays < 0 || e.afterDays > 60) errors.push(`${where}: afterDays must be 0-60`);
    if (i === 0 && e.afterDays !== 0) warnings.push(`${where}: the first email usually goes out on confirmation (afterDays: 0)`);
  });
}
for (const seg of SEGMENTS) if (!SEQUENCES[seg]) warnings.push(`list "${seg}" has no welcome chain`);

const pi = process.argv.indexOf("--preview");
if (pi !== -1) {
  const id = process.argv[pi + 1];
  const chain = Object.values(SEQUENCES).flatMap((emails) => emails.map((e, i) => ({ e, series: { n: i + 1, of: emails.length } })));
  const found = ISSUES.find((x) => x.id === id) ? { e: ISSUES.find((x) => x.id === id) } : chain.find((x) => x.e.id === id);
  if (id !== "confirm" && !found) errors.push(`--preview: no issue or welcome email with id ${id}`);
  else {
    const mail = found ? issueEmail(found.e, { token: "0".repeat(48), series: found.series }) : confirmEmail({ token: "0".repeat(48) });
    mkdirSync(".newsletter-preview", { recursive: true });
    writeFileSync(`.newsletter-preview/${id}.html`, mail.html);
    writeFileSync(`.newsletter-preview/${id}.txt`, `Subject: ${mail.subject}\n\n${mail.text}\n`);
    console.log(`Preview written: .newsletter-preview/${id}.html and .txt`);
  }
}

for (const w of warnings) console.log(`WARN  ${w}`);
for (const e of errors) console.log(`ERROR ${e}`);
const due = ISSUES.filter((x) => x.status !== "draft").map((x) => `${x.id} (${x.status})`);
const chainCount = (st) => Object.values(SEQUENCES).flat().filter((e) => e.status === st).length;
console.log(`Newsletter check: ${ISSUES.length} issue(s)${due.length ? `, active: ${due.join(", ")}` : ", all drafts"}; welcome chains: ${Object.keys(SEQUENCES).length} lists, ${chainCount("send")} live, ${chainCount("test")} in test, ${chainCount("draft")} draft.`);
if (errors.length) { console.log("FAILED."); process.exit(1); }
console.log("PASSED.");
