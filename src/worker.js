// Rise Not Fall Worker. Runs only for /api/* and /go/* (see run_worker_first in wrangler.jsonc).
// Every other URL is served directly from ./public without touching this code.
//
// Privacy rules for anything stored (see CLAUDE.md): never store IP addresses,
// user agents, real names or emails unless a feature truly needs them and the
// user has consented. This file only stores anonymous daily counts.

import { AFFILIATES, QUIZZES, RESULT_CODES, NETWORKS } from "./affiliates.js";

const API_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

const CHANNELS = ["tt", "ig", "fb", "rd", "qa", "yt"];
const EVENTS = ["quiz_start", "quiz_complete", "result_view", "subscribe"];
const SLUG = /^[a-z0-9-]{1,40}$/;
// Crawlers and link previewers still get redirected, but aren't counted. The user agent is only read, never stored.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|headless|lighthouse/i;
const isBot = (request) => BOT.test(request.headers.get("User-Agent") || "");

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: API_HEADERS });
}

const day = () => new Date().toISOString().slice(0, 10);
const channelOf = (v) => (CHANNELS.includes(v) ? v : "none");
const quizOf = (v) => (QUIZZES.includes(v) || v === "newsletter" ? v : "none");
const slugOf = (v) => (v && SLUG.test(v) ? v : "none");

function clickId() {
  const b = crypto.getRandomValues(new Uint8Array(6));
  return Array.from(b, (x) => (x % 36).toString(36)).join("");
}

// GET /go/<provider>?q=<quiz>&r=<result>&p=<placement>&s=<channel>
// Counts the click (anonymous, aggregated) and redirects to the provider's tracking link with sub-IDs.
async function go(request, env, ctx, url) {
  const id = url.pathname.slice(4).replace(/\/$/, "");
  const aff = AFFILIATES[id];
  const headers = { "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" };
  if (!aff) return new Response(null, { status: 302, headers: { ...headers, Location: "/compare" } });

  const q = url.searchParams;
  const t = { channel: channelOf(q.get("s")), quiz: quizOf(q.get("q")), result: slugOf(q.get("r")), placement: slugOf(q.get("p")) };
  // Quizzes with coded results only accept their known result names.
  if (RESULT_CODES[t.quiz] && !RESULT_CODES[t.quiz][t.result]) t.result = "none";

  let target = aff.fallback;
  if (aff.link && NETWORKS[aff.network]) {
    const code = RESULT_CODES[t.quiz] ? RESULT_CODES[t.quiz][t.result] || "x" : t.result;
    target = NETWORKS[aff.network](aff.link, { ...t, result: code, clickId: clickId() });
  }

  if (env.DB && !isBot(request)) {
    ctx.waitUntil(
      env.DB.prepare(
        `INSERT INTO click_counts (day, provider, channel, quiz, result, placement, clicks)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, 1)
         ON CONFLICT (day, provider, channel, quiz, result, placement) DO UPDATE SET clicks = clicks + 1`,
      )
        .bind(day(), id, t.channel, t.quiz, t.result, t.placement)
        .run()
        .catch((e) => console.error("click count failed", e.message)),
    );
  }
  return new Response(null, { status: 302, headers: { ...headers, Location: target } });
}

// ---------- newsletter ----------
// Must match CONSENT in site/newsletter.mjs: this exact wording is recorded with each signup.
const CONSENT_TEXT = "Email me the Rise Not Fall newsletter. I can unsubscribe any time.";
const SEGMENTS = ["general", "performance", "confidence", "straight-talk"];
const EMAIL = /^[^\s@<>()",;:]{1,64}@[a-z0-9.-]{1,190}\.[a-z]{2,24}$/;

function token() {
  const b = crypto.getRandomValues(new Uint8Array(24));
  return Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("");
}

async function readForm(request) {
  const type = request.headers.get("Content-Type") || "";
  const raw = await request.text();
  if (raw.length > 2000) return null;
  if (type.includes("application/json")) { try { return JSON.parse(raw); } catch { return null; } }
  return Object.fromEntries(new URLSearchParams(raw));
}

const page = (title, text) =>
  new Response(`<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>${title} | Rise Not Fall</title><link rel="stylesheet" href="/assets/site.css"></head><body><main class="hero"><div class="wrap narrow"><h1>${title}</h1><p class="lead">${text}</p><p><a class="btn btn-blue" href="/">Back to Rise Not Fall</a></p></div></main></body></html>`, {
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "X-Robots-Tag": "noindex, nofollow", "Referrer-Policy": "no-referrer" },
  });

const routes = {
  // Confirms the Worker can reach the database. Returns no stored data.
  "GET /api/health": async (request, env) => {
    try {
      const row = await env.DB.prepare("SELECT 1 AS ok").first();
      return json({ status: "ok", database: row && row.ok === 1 ? "connected" : "unexpected" });
    } catch (e) {
      console.error("health check failed", e);
      return json({ status: "error", database: "unreachable" }, 503);
    }
  },

  // Anonymous funnel counts from the quizzes: {e, q, r, s}. Nothing else is read or stored.
  "POST /api/event": async (request, env, ctx) => {
    const raw = await request.text();
    if (raw.length > 400) return json({ error: "too_large" }, 413);
    let d;
    try { d = JSON.parse(raw); } catch { return json({ error: "bad_request" }, 400); }
    if (!d || !EVENTS.includes(d.e)) return json({ error: "bad_request" }, 400);
    if (isBot(request)) return new Response(null, { status: 204, headers: API_HEADERS });
    ctx.waitUntil(
      env.DB.prepare(
        `INSERT INTO funnel_counts (day, event, quiz, result, channel, n)
         VALUES (?1, ?2, ?3, ?4, ?5, 1)
         ON CONFLICT (day, event, quiz, result, channel) DO UPDATE SET n = n + 1`,
      )
        .bind(day(), d.e, quizOf(d.q), slugOf(d.r), channelOf(d.s))
        .run()
        .catch((e) => console.error("event count failed", e.message)),
    );
    return new Response(null, { status: 204, headers: API_HEADERS });
  },
};

// POST /api/subscribe: newsletter signup (JSON from site.js, or a plain form post without JavaScript).
// Stores email, segment, page, consent wording and time, and a random token. Nothing else.
routes["POST /api/subscribe"] = async (request, env) => {
  const d = await readForm(request);
  const isForm = !(request.headers.get("Content-Type") || "").includes("application/json");
  const source = d && /^\/[a-z0-9/-]{0,80}$/.test(d.source || "") ? d.source : "/";
  const reply = (ok, error) =>
    isForm
      ? new Response(null, { status: 303, headers: { Location: `${source}?${ok ? "subscribed=1" : "subscribe_error=1"}#newsletter`, "Cache-Control": "no-store" } })
      : json(ok ? { ok: true } : { ok: false, error }, ok ? 200 : 400);
  if (!d) return reply(false, "bad_request");
  if (d.website || isBot(request)) return reply(true); // honeypot or bot: pretend it worked, store nothing
  const email = String(d.email || "").trim().toLowerCase();
  if (email.length > 254 || !EMAIL.test(email)) return reply(false, "invalid_email");
  if (!(d.consent === true || d.consent === "yes")) return reply(false, "consent_required");
  const segment = SEGMENTS.includes(d.segment) ? d.segment : "general";
  try {
    // An address that's already on the list gets the same reply, so the form can't be used to check who signed up.
    await env.DB.prepare(
      `INSERT INTO subscribers (email, segment, source, status, consent_text, consent_at, token)
       VALUES (?1, ?2, ?3, 'pending', ?4, ?5, ?6) ON CONFLICT (email) DO NOTHING`,
    ).bind(email, segment, source, CONSENT_TEXT, new Date().toISOString(), token()).run();
  } catch (e) {
    console.error("subscribe failed", e.message);
    return isForm ? reply(false) : json({ ok: false, error: "unavailable" }, 503);
  }
  return reply(true);
};

// GET /api/unsubscribe?t=<token>: deletes the subscriber entirely.
routes["GET /api/unsubscribe"] = async (request, env, ctx, url) => {
  const t = url.searchParams.get("t") || "";
  if (!/^[0-9a-f]{48}$/.test(t)) return page("Link not recognized", "This unsubscribe link isn’t valid. Email contact@risenotfall.com and we’ll remove you by hand.");
  try {
    await env.DB.prepare("DELETE FROM subscribers WHERE token = ?1").bind(t).run();
  } catch (e) {
    console.error("unsubscribe failed", e.message);
    return page("Something went wrong", "We couldn’t process that just now. Try again, or email contact@risenotfall.com and we’ll remove you by hand.");
  }
  return page("You’re unsubscribed", "Your email address has been deleted from our list. You won’t hear from us again.");
};

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/go/") && (request.method === "GET" || request.method === "HEAD")) return go(request, env, ctx, url);
    const handler = routes[`${request.method} ${url.pathname}`];
    if (handler) return handler(request, env, ctx, url);
    if (url.pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },
};
