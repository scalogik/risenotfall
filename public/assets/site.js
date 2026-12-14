/* Rise Not Fall: shared page script.
   - Quick exit button.
   - Remembers the social source tag (?s=tt) for this visit in sessionStorage (no cookies)
     and adds it to every /go/ affiliate link.
   - RNF.track(): anonymous funnel counts (event, quiz, result, channel). No IDs, no answers.
   - On result pages, tells a visitor who just finished the quiz apart from one opening a shared link. */
(function () {
  "use strict";
  var CHANNELS = ["tt", "ig", "fb", "rd", "qa", "yt"];
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    clear: function () { try { sessionStorage.clear(); } catch (e) {} }
  };

  // Source tag
  var s = null;
  try { s = new URL(location.href).searchParams.get("s"); } catch (e) {}
  if (s && CHANNELS.indexOf(s) !== -1) store.set("rnf:s", s);
  function source() { return store.get("rnf:s"); }

  function withSource(href) {
    var ch = source();
    if (!ch || href.indexOf("/go/") !== 0) return href;
    return href + (href.indexOf("?") === -1 ? "?" : "&") + "s=" + ch;
  }
  function decorate(root) {
    var links = (root || document).querySelectorAll('a[href^="/go/"]');
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      if (a.getAttribute("data-src-done")) continue;
      a.setAttribute("href", withSource(a.getAttribute("href")));
      a.setAttribute("data-src-done", "1");
    }
  }

  function track(event, data) {
    data = data || {};
    var body = JSON.stringify({ e: event, q: data.q || "", r: data.r || "", s: source() || "" });
    try {
      if (navigator.sendBeacon) navigator.sendBeacon("/api/event", new Blob([body], { type: "text/plain" }));
      else fetch("/api/event", { method: "POST", body: body, keepalive: true });
    } catch (e) {}
  }

  window.RNF = { source: source, withSource: withSource, decorate: decorate, track: track, store: store };

  // Quick exit: leave immediately and replace this page in history.
  var exit = document.getElementById("exit");
  if (exit) exit.addEventListener("click", function () {
    store.clear();
    var u = "https://www.google.com/";
    try { window.top.location.replace(u); } catch (e) { location.replace(u); }
  });

  decorate();

  // Result pages
  var b = document.body;
  var quiz = b.getAttribute("data-quiz"), result = b.getAttribute("data-result");
  if (quiz && result) {
    var mine = store.get("rnf:last") === quiz + "/" + result;
    var flag = document.querySelector("[data-own-result]");
    var shared = document.querySelector("[data-shared-result]");
    if (mine) { if (flag) flag.hidden = false; if (shared) shared.hidden = true; }
    track("result_view", { q: quiz, r: result });
  }
})();
