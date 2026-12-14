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
const EVENTS = ["quiz_start", "quiz_complete", "result_view"];
const SLUG = /^[a-z0-9-]{1,40}$/;
// Crawlers and link previewers still get redirected, but aren't counted. The user agent is only read, never stored.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|headless|lighthouse/i;
const isBot = (request) => BOT.test(request.headers.get("User-Agent") || "");

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: API_HEADERS });
}

const day = () => new Date().toISOString().slice(0, 10);
const channelOf = (v) => (CHANNELS.includes(v) ? v : "none");
const quizOf = (v) => (QUIZZES.includes(v) ? v : "none");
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
