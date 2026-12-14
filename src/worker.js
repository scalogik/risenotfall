// Rise Not Fall API. Runs only for /api/* (see run_worker_first in wrangler.jsonc).
// Every other URL is served directly from ./public without touching this code.
//
// Privacy rules for anything stored (see CLAUDE.md): never store IP addresses,
// user agents, real names or emails unless a feature truly needs them and the
// user has consented. Use anonymous handles.

const API_HEADERS = {
  "Content-Type": "application/json; charset=utf-8",
  "Cache-Control": "no-store",
  "X-Robots-Tag": "noindex, nofollow",
  "X-Content-Type-Options": "nosniff",
  "Referrer-Policy": "strict-origin-when-cross-origin",
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), { status, headers: API_HEADERS });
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
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const handler = routes[`${request.method} ${url.pathname}`];
    if (handler) return handler(request, env, url);
    if (url.pathname.startsWith("/api/")) return json({ error: "not_found" }, 404);
    return env.ASSETS.fetch(request);
  },
};
