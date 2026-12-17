// Rise Not Fall Worker. Runs only for /api/* and /go/* (see run_worker_first in wrangler.jsonc).
// Every other URL is served directly from ./public without touching this code.
//
// Privacy rules for anything stored (see CLAUDE.md): never store IP addresses,
// user agents, real names or emails unless a feature truly needs them and the
// user has consented. Counts are anonymous; newsletter emails are stored only with
// recorded consent (see src/newsletter/).

import { AFFILIATES, QUIZZES, RESULT_CODES, NETWORKS } from "./affiliates.js";
import { PROVIDER_SITES } from "./provider-sites.js";
import { afterSignup, confirmGet, confirmPost, runNewsletter, sesEvents, unsubscribeGet, unsubscribePost } from "./newsletter/index.js";
import { SEGMENTS } from "./newsletter/config.js";

const API_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

const CHANNELS = ["tt", "ig", "fb", "rd", "qa", "yt", "em"]; // em = links in our newsletter
const EVENTS = ["quiz_start", "quiz_complete", "result_view", "subscribe"]; // also counted in this site's own D1
// Everything sent to the analytics hub (scalogik/analytics-hub) through the HUB service binding.
const HUB_EVENTS = [...EVENTS, "pageview", "quiz_step", "calc_use", "share"];
const HUB_SITE = "risenotfall";
const SLUG = /^[a-z0-9-]{1,40}$/;
// Crawlers and link previewers still get redirected, but aren't counted. The user agent is only read, never stored.
const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|embedly|headless|lighthouse/i;
const isBot = (request) => BOT.test(request.headers.get("User-Agent") || "");

// Passes anonymous events to the analytics hub, which keeps only daily counts. The country code, user agent and
// network number (ASN) go along only so the hub can tell "US" and "mobile" apart and filter out bots and
// data-centre traffic; it stores none of them, and never sees the IP. Bot requests are passed on too, so the hub
// can count how many it filtered; it never counts them as visits.
// Without the binding (local dev without the hub, or before it's deployed) nothing is sent.
function toHub(env, ctx, request, events) {
  if (!env.HUB) return;
  const cf = request.cf || {};
  const meta = { country: cf.country || "", ua: request.headers.get("User-Agent") || "", asn: cf.asn || 0 };
  ctx.waitUntil(Promise.resolve().then(() => env.HUB.record(HUB_SITE, events, meta)).catch((e) => console.error("hub failed", e.message)));
}

// Path of the page a same-site request came from (the Referer header is read, never stored).
function fromPath(request, url) {
  try {
    const ref = new URL(request.headers.get("Referer") || "");
    return ref.origin === url.origin ? ref.pathname : "/other";
  } catch {
    return "/other";
  }
}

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

// GET /go/<provider>?q=<quiz>&r=<result>&p=<placement>&s=<channel>&src=<visit source>
// Counts the click (anonymous, aggregated) and redirects to the provider's tracking link with sub-IDs.
// src (e.g. search:google) is only counted in the hub; it is never passed to the network.
async function go(request, env, ctx, url) {
  const id = url.pathname.slice(4).replace(/\/$/, "");
  // A provider without an affiliate entry yet still redirects to its own site (and the click is counted).
  const aff = AFFILIATES[id] || (Object.hasOwn(PROVIDER_SITES, id) ? { network: null, link: null, fallback: PROVIDER_SITES[id] } : null);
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

  toHub(env, ctx, request, [{ e: "click", provider: id, p: fromPath(request, url), q: t.quiz, r: t.result, pl: t.placement, s: t.channel === "none" ? "" : t.channel, src: q.get("src") || "" }]);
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
const CONSENT_TEXT = "Email me the Rise Not Fall newsletter, starting with a few welcome emails. I can unsubscribe any time.";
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

  // Anonymous counts from hub.js and site.js: {e, p, src, q, r, n, s, first}. Nothing else is read or stored.
  // Quiz funnel events also go to this site's own funnel_counts; every event goes to the hub.
  "POST /api/event": async (request, env, ctx) => {
    const raw = await request.text();
    if (raw.length > 600) return json({ error: "too_large" }, 413);
    let d;
    try { d = JSON.parse(raw); } catch { return json({ error: "bad_request" }, 400); }
    if (!d || typeof d !== "object" || !HUB_EVENTS.includes(d.e)) return json({ error: "bad_request" }, 400);
    toHub(env, ctx, request, [d]); // the hub filters bots itself (and counts them as filtered)
    if (isBot(request)) return new Response(null, { status: 204, headers: API_HEADERS });
    if (!EVENTS.includes(d.e)) return new Response(null, { status: 204, headers: API_HEADERS });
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
routes["POST /api/subscribe"] = async (request, env, ctx) => {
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
  // Confirmation email in the background: same reply and timing whether or not the address was already listed.
  ctx.waitUntil(afterSignup(env, email));
  return reply(true);
};

// Double opt-in, unsubscribe (GET shows a button; POST deletes, which is also the one-click target),
// and bounce/complaint notifications from Amazon SES. See src/newsletter/index.js.
routes["GET /api/confirm"] = confirmGet;
routes["POST /api/confirm"] = confirmPost;
routes["GET /api/unsubscribe"] = unsubscribeGet;
routes["POST /api/unsubscribe"] = unsubscribePost;
routes["POST /api/ses-events"] = sesEvents;

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/go/") && (request.method === "GET" || request.method === "HEAD")) return go(request, env, ctx, url);
    const handler = routes[`${request.method} ${url.pathname}`];
    if (handler) return handler(request, env, ctx, url);
    if (url.pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },

  // Every minute (wrangler.jsonc "triggers"): sends due confirmation emails and newsletter issues,
  // and deletes unconfirmed signups that have expired.
  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      runNewsletter(env)
        .then((r) => { if (r.confirmations || r.welcome || (r.tests && r.tests.length) || Object.keys(r.issues || {}).length || r.stopped || r.confirmationsPaused) console.log("newsletter", JSON.stringify(r)); })
        .catch((e) => console.error("newsletter run failed", e.message)),
    );
  },
};
