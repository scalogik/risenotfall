/* Copied from scalogik/analytics-hub client/hub.js (v2). Update it there first, then copy it here. */
/* analytics-hub client (v2). Cookie-less, anonymous, about 2 KB.
   Copy this file into a site's static assets and load it before other scripts:
     <script src="/assets/hub.js" data-endpoint="/api/event" defer></script>
   It sends events to the site's OWN Worker (data-endpoint), which adds the site id and passes them
   to the hub over a service binding. Visitors never connect to the hub.

   What it does:
   - Works out where this visit came from, once per tab session, and keeps it in sessionStorage
     (deleted when the tab closes). The label is a category such as "search:google" or "tag:tt".
     The full referrer URL, the user agent and the query string are never sent.
   - Sends one page view per page load, with the path only. The first one of the visit is flagged.
   - hub.track(event, props) for other events: quiz_start, quiz_step, quiz_complete, result_view,
     subscribe, calc_use, share. Props: q (quiz), r (result), n (question number), label (short code).
   No cookies, no identifiers, no fingerprinting, nothing stored on a server but daily totals.
   Automated browsers (navigator.webdriver, set by Selenium, Puppeteer, Playwright...) send nothing. */
(function () {
  "use strict";
  // Automated browsers announce themselves; don't count them. hub.track() becomes a no-op.
  if (navigator.webdriver) { window.hub = { track: function () {}, source: function () { return null; } }; return; }
  var me = document.currentScript;
  var endpoint = (me && me.getAttribute("data-endpoint")) || "/api/event";
  var tagParam = (me && me.getAttribute("data-tag-param")) || "s";
  var KEY = "hub:src";

  function get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} }

  var SEARCH = [
    [/(^|\.)google\./, "google"], [/(^|\.)bing\.com$/, "bing"], [/(^|\.)duckduckgo\.com$/, "duckduckgo"],
    [/(^|\.)yahoo\./, "yahoo"], [/(^|\.)ecosia\.org$/, "ecosia"], [/^search\.brave\.com$/, "brave"],
    [/(^|\.)yandex\./, "yandex"], [/(^|\.)baidu\.com$/, "baidu"], [/(^|\.)startpage\.com$/, "startpage"],
    [/(^|\.)qwant\.com$/, "qwant"], [/(^|\.)naver\.com$/, "naver"], [/(^|\.)kagi\.com$/, "kagi"]
  ];
  var AI = [
    [/(^|\.)chatgpt\.com$|(^|\.)openai\.com$/, "chatgpt"], [/(^|\.)perplexity\.ai$/, "perplexity"],
    [/(^|\.)claude\.ai$/, "claude"], [/^gemini\.google\.com$/, "gemini"], [/^copilot\.microsoft\.com$/, "copilot"]
  ];
  var SOCIAL = [
    [/(^|\.)tiktok\.com$/, "tiktok"], [/(^|\.)instagram\.com$/, "instagram"],
    [/(^|\.)facebook\.com$|(^|\.)fb\.com$|(^|\.)fb\.me$/, "facebook"], [/(^|\.)reddit\.com$/, "reddit"],
    [/^t\.co$|(^|\.)x\.com$|(^|\.)twitter\.com$/, "x"], [/(^|\.)youtube\.com$|^youtu\.be$/, "youtube"],
    [/(^|\.)pinterest\./, "pinterest"], [/(^|\.)linkedin\.com$|^lnkd\.in$/, "linkedin"], [/(^|\.)quora\.com$/, "quora"],
    [/(^|\.)threads\.net$/, "threads"], [/(^|\.)snapchat\.com$/, "snapchat"]
  ];
  // In-app browsers: the user agent is only read here, never sent.
  var INAPP = [[/BytedanceWebview|musical_ly|TikTok/i, "tiktok"], [/Instagram/i, "instagram"], [/FBAN|FBAV|FB_IAB/i, "facebook"], [/Snapchat/i, "snapchat"], [/LinkedInApp/i, "linkedin"], [/Pinterest/i, "pinterest"]];

  function match(list, s) { for (var i = 0; i < list.length; i++) if (list[i][0].test(s)) return list[i][1]; return null; }

  function classify() {
    var q, tag, ua = navigator.userAgent || "", host = "";
    try { q = new URL(location.href).searchParams; tag = (q.get(tagParam) || q.get("utm_source") || "").toLowerCase(); } catch (e) {}
    if (tag && /^[a-z0-9_-]{1,20}$/.test(tag)) return "tag:" + tag;
    var app = match(INAPP, ua);
    if (app) return "inapp:" + app;
    try { host = document.referrer ? new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "") : ""; } catch (e) {}
    if (!host) return "direct";
    if (host === location.hostname.toLowerCase().replace(/^www\./, "")) return "internal";
    var m = match(AI, host); if (m) return "ai:" + m;
    m = match(SEARCH, host); if (m) return "search:" + m;
    m = match(SOCIAL, host); if (m) return "social:" + m;
    return /^[a-z0-9.-]{1,60}$/.test(host) ? "ref:" + host : "ref:other";
  }

  var first = false, src = get(KEY);
  if (!src) { src = classify(); set(KEY, src); first = true; }

  function send(body) {
    var data = JSON.stringify(body);
    try {
      if (navigator.sendBeacon && navigator.sendBeacon(endpoint, new Blob([data], { type: "text/plain" }))) return;
      fetch(endpoint, { method: "POST", body: data, keepalive: true, headers: { "Content-Type": "text/plain" } });
    } catch (e) {}
  }

  function track(event, props) {
    var body = { e: event, p: location.pathname, src: src };
    props = props || {};
    for (var k in props) if (Object.prototype.hasOwnProperty.call(props, k) && props[k] != null && props[k] !== "") body[k] = props[k];
    send(body);
  }

  window.hub = { track: track, source: function () { return src; } };

  function pageview() { track("pageview", first ? { first: 1 } : null); }
  // Don't count a page the browser only prerendered and the visitor never opened.
  if (document.prerendering) document.addEventListener("prerenderingchange", pageview, { once: true });
  else pageview();
})();
