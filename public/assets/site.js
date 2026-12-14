/* Rise Not Fall: shared page script.
   - Remembers the social source tag (?s=tt) for this visit in sessionStorage (no cookies)
     and adds it to every /go/ affiliate link.
   - RNF.track(): anonymous funnel counts (event, quiz, result, channel). No IDs, no answers.
   - On result pages, tells a visitor who just finished the quiz apart from one opening a shared link. */
(function () {
  "use strict";
  var CHANNELS = ["tt", "ig", "fb", "rd", "qa", "yt", "em"];
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) {} },
    clear: function () { try { sessionStorage.clear(); } catch (e) {} }
  };

  // Source tag
  // The tag is then removed from the address bar, so a link someone copies and shares
  // doesn't credit the wrong channel.
  var s = null, fromSocialLink = false;
  try {
    var here = new URL(location.href);
    s = here.searchParams.get("s");
    if (s && CHANNELS.indexOf(s) !== -1) {
      store.set("rnf:s", s);
      fromSocialLink = true;
      here.searchParams.delete("s");
      history.replaceState(null, "", here.pathname + here.search + here.hash);
    }
  } catch (e) {}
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

  window.RNF = { source: source, withSource: withSource, decorate: decorate, track: track, store: store, fromSocialLink: fromSocialLink };

  decorate();

  // Newsletter: send without leaving the page, and say plainly what happened.
  var MSG = {
    ok: "You’re on the list. We’ll email you to confirm before we send anything.",
    invalid_email: "That email address doesn’t look right. Check it and try again.",
    consent_required: "Tick the box to say you’d like the newsletter.",
    error: "Something went wrong on our side. Please try again in a minute."
  };
  var forms = document.querySelectorAll("[data-newsletter]");
  for (var nf = 0; nf < forms.length; nf++) (function (f) {
    var msg = f.querySelector(".nl-msg"), btn = f.querySelector('button[type="submit"]');
    try {
      var q = new URL(location.href).searchParams;
      if (q.get("subscribed") === "1") msg.textContent = MSG.ok;
      if (q.get("subscribe_error") === "1") msg.textContent = MSG.error;
    } catch (e) {}
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var data = {};
      new FormData(f).forEach(function (v, k) { data[k] = v; });
      btn.disabled = true;
      fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().catch(function () { return { ok: false }; }); })
        .then(function (r) {
          msg.textContent = r.ok ? MSG.ok : (MSG[r.error] || MSG.error);
          f.classList.toggle("done", !!r.ok);
          if (r.ok) track("subscribe", { q: "newsletter" });
        })
        .catch(function () { msg.textContent = MSG.error; })
        .then(function () { btn.disabled = false; });
    });
  })(forms[nf]);

  // Phone menu: the three-bar button opens and closes it; Escape, a link or a tap outside closes it.
  var head = document.querySelector(".site-head"), menuBtn = document.querySelector(".menu-btn");
  if (head && menuBtn) {
    var setMenu = function (open) {
      head.classList.toggle("open", open);
      menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    menuBtn.addEventListener("click", function () { setMenu(!head.classList.contains("open")); });
    head.addEventListener("keydown", function (e) { if (e.key === "Escape" && head.classList.contains("open")) { setMenu(false); menuBtn.focus(); } });
    document.addEventListener("click", function (e) { if (head.classList.contains("open") && !head.contains(e.target)) setMenu(false); });
    var navLinks = head.querySelectorAll(".main-nav a");
    for (var nl = 0; nl < navLinks.length; nl++) navLinks[nl].addEventListener("click", function () { setMenu(false); });
  }

  // Wide tables: show the "More columns" cue and edge fade only while there is more to see.
  var blocks = document.querySelectorAll("[data-table-block]");
  for (var t = 0; t < blocks.length; t++) (function (b) {
    var sc = b.querySelector(".table-scroll"), btn = b.querySelector("[data-scroll-more]");
    if (!sc) return;
    function update() {
      var can = sc.scrollWidth > sc.clientWidth + 2;
      var end = sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 4;
      b.classList.toggle("can-scroll", can);
      b.classList.toggle("at-end", can && end);
      if (btn) btn.querySelector("span").textContent = end ? "Back to start" : "More columns";
    }
    sc.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    if (btn) btn.addEventListener("click", function () {
      var end = sc.scrollLeft + sc.clientWidth >= sc.scrollWidth - 4;
      sc.scrollBy({ left: end ? -sc.scrollWidth : sc.clientWidth * 0.7, behavior: "smooth" });
    });
    update();
  })(blocks[t]);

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

  // Share a result: the phone's share sheet where available, otherwise copy the link.
  var shareBtns = document.querySelectorAll("[data-share]");
  for (var sb = 0; sb < shareBtns.length; sb++) (function (btn) {
    btn.hidden = false;
    btn.addEventListener("click", function () {
      var link = document.querySelector('link[rel="canonical"]');
      var url = link ? link.href : location.href.split(/[?#]/)[0];
      var text = btn.getAttribute("data-share-text") || document.title;
      if (navigator.share) { navigator.share({ title: text, text: text, url: url }).catch(function () {}); return; }
      var label = btn.querySelector("span");
      function done(msg) { if (label) { var old = label.textContent; label.textContent = msg; setTimeout(function () { label.textContent = old; }, 2200); } }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () { done("Link copied"); }, function () { done(url); });
      else done(url);
    });
  })(shareBtns[sb]);
})();
