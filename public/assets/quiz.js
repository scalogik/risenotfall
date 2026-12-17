/* Rise Not Fall quiz engine. One engine, quizzes defined as data.
   The page holds the quiz in <script type="application/json" id="quiz-def">.
   Answers never leave the browser: only anonymous counts are sent (see site.js): quiz started,
   question number reached (for drop-off), completed, and the result name.

   Quiz types
   - "archetype": options add points to named scores; "rules" pick a result; the visitor goes to its static page.
   - "match": answers are scored against providers (<script id="providers-data">) using quiz.scoring,
     and the top 3 are drawn into #match-results. The method is published at /how-we-rank. */
(function () {
  "use strict";
  var defEl = document.getElementById("quiz-def");
  if (!defEl) return;
  var quiz = JSON.parse(defEl.textContent);
  var RNF = window.RNF || { track: function () {}, withSource: function (h) { return h; }, store: { get: function () {}, set: function () {} }, decorate: function () {} };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;

  var state = { i: 0, answers: {} };
  var overlay, opener, started = false, stepped = {};

  function el(tag, attrs, html) {
    var n = document.createElement(tag);
    for (var k in attrs || {}) n.setAttribute(k, attrs[k]);
    if (html != null) n.innerHTML = html;
    return n;
  }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

  var ICON_BACK = '<svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" stroke="currentColor" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var ICON_X = '<svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>';
  var ICON_TICK = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12l5 5 9-10" stroke="#D4F25A" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  // ---------- overlay ----------
  function open(e) {
    opener = e && e.currentTarget;
    if (!started) { started = true; RNF.track("quiz_start", { q: quiz.id }); }
    state = { i: 0, answers: {} };
    overlay = el("div", { class: "qz", role: "dialog", "aria-modal": "true", "aria-labelledby": "qz-q" });
    overlay.addEventListener("keydown", onKey);
    document.body.appendChild(overlay);
    document.documentElement.classList.remove("qz-pending");
    document.documentElement.classList.add("qz-open");
    document.body.classList.add("qz-open");
    draw();
  }
  function close() {
    if (!overlay) return;
    overlay.remove();
    overlay = null;
    document.documentElement.classList.remove("qz-open");
    document.body.classList.remove("qz-open");
    if (location.hash === "#start") try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    if (opener && opener.focus) opener.focus();
  }
  function onKey(e) {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    var f = overlay.querySelectorAll("button:not([disabled]), a[href]");
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function draw() {
    var q = quiz.questions[state.i];
    var n = quiz.questions.length;
    var sel = state.answers[q.id] || [];
    var tiles = q.layout === "tiles";
    var html =
      '<div class="qz-in">' +
      '<div class="qz-bar">' +
      '<button type="button" class="qz-icon" data-act="back" aria-label="Previous question"' + (state.i === 0 ? " disabled" : "") + ">" + ICON_BACK + "</button>" +
      '<span class="qz-count" aria-hidden="true">' + (state.i + 1) + " / " + n + "</span>" +
      '<button type="button" class="qz-icon" data-act="close" aria-label="Close quiz">' + ICON_X + "</button>" +
      "</div>" +
      '<div class="qz-prog" role="progressbar" aria-label="Quiz progress" aria-valuemin="0" aria-valuemax="' + n + '" aria-valuenow="' + state.i + '"><span style="width:' + Math.round((state.i / n) * 100) + '%"></span></div>' +
      '<div class="qz-main">' +
      '<p class="vh">Question ' + (state.i + 1) + " of " + n + "</p>" +
      '<h2 class="qz-q" id="qz-q" tabindex="-1">' + esc(q.text) + "</h2>" +
      (q.hint ? '<p class="qz-hint">' + esc(q.hint) + "</p>" : "") +
      '<div class="qz-opts' + (tiles ? " tiles" : "") + '" role="group" aria-labelledby="qz-q">' +
      q.options.map(function (o) {
        var on = sel.indexOf(o.id) !== -1;
        return '<button type="button" class="qz-opt" data-opt="' + esc(o.id) + '" aria-pressed="' + on + '"><span>' + esc(o.label) + '</span><span class="tick">' + ICON_TICK + "</span></button>";
      }).join("") +
      "</div>" +
      '<p class="qz-note">' + (q.multi ? "Pick as many as fit, then tap Next. " : "") + "Your answers stay on your device.</p>" +
      "</div>" +
      (q.multi || sel.length
        ? '<div class="qz-foot"><button type="button" class="qz-next" data-act="next"' + (sel.length ? "" : " disabled") + ">" + (state.i === n - 1 ? "See my result" : "Next") + " →</button></div>"
        : "") +
      "</div>";
    overlay.innerHTML = html;
    overlay.scrollTop = 0;
    overlay.querySelector("[data-act=close]").onclick = close;
    overlay.querySelector("[data-act=back]").onclick = function () { if (state.i > 0) { state.i--; draw(); } };
    var next = overlay.querySelector("[data-act=next]");
    if (next) next.onclick = advance;
    var opts = overlay.querySelectorAll(".qz-opt");
    for (var k = 0; k < opts.length; k++) opts[k].onclick = pick;
    overlay.querySelector("#qz-q").focus();
  }

  function pick(e) {
    var q = quiz.questions[state.i];
    var id = e.currentTarget.getAttribute("data-opt");
    var opt = q.options.filter(function (o) { return o.id === id; })[0];
    var cur = (state.answers[q.id] || []).slice();
    if (q.multi) {
      var at = cur.indexOf(id);
      if (at !== -1) cur.splice(at, 1);
      else if (opt.exclusive) cur = [id];
      else {
        cur = cur.filter(function (x) { return !q.options.some(function (o) { return o.id === x && o.exclusive; }); });
        cur.push(id);
      }
      state.answers[q.id] = cur;
      var btns = overlay.querySelectorAll(".qz-opt");
      for (var k = 0; k < btns.length; k++) btns[k].setAttribute("aria-pressed", cur.indexOf(btns[k].getAttribute("data-opt")) !== -1);
      overlay.querySelector("[data-act=next]").disabled = !cur.length;
    } else {
      state.answers[q.id] = [id];
      e.currentTarget.setAttribute("aria-pressed", "true");
      var all = overlay.querySelectorAll(".qz-opt");
      for (var j = 0; j < all.length; j++) all[j].disabled = true;
      setTimeout(advance, reduce ? 0 : 220);
    }
  }

  function advance() {
    // Drop-off per question: counts "question N answered" once per page load, never the answer.
    if (!stepped[state.i]) { stepped[state.i] = true; RNF.track("quiz_step", { q: quiz.id, n: state.i + 1 }); }
    if (state.i < quiz.questions.length - 1) { state.i++; draw(); return; }
    finish();
  }

  // ---------- results ----------
  function tally() {
    var t = {};
    (quiz.scores || []).forEach(function (s) { t[s] = 0; });
    quiz.questions.forEach(function (q) {
      (state.answers[q.id] || []).forEach(function (id) {
        var o = q.options.filter(function (x) { return x.id === id; })[0];
        if (o && o.score) for (var k in o.score) t[k] = (t[k] || 0) + o.score[k];
      });
    });
    return t;
  }
  function decide(t) {
    for (var i = 0; i < quiz.rules.length; i++) {
      var r = quiz.rules[i], c = r["if"];
      if (!c) return r.then;
      if (c.answer && (state.answers[c.answer] || []).some(function (a) { return c["in"].indexOf(a) !== -1; })) return r.then;
      if (c.lead && t[c.lead[0]] - t[c.lead[1]] >= c.by) return r.then;
      if (c.top) {
        // Highest score wins; ties go to the score listed first in quiz.scores.
        var best = null;
        quiz.scores.forEach(function (k) { if (best === null || t[k] > t[best]) best = k; });
        return best;
      }
    }
  }

  function finish() {
    if (quiz.type === "archetype") {
      var result = decide(tally());
      RNF.track("quiz_complete", { q: quiz.id, r: result });
      RNF.store.set("rnf:last", quiz.id + "/" + result);
      overlay.innerHTML = '<div class="qz-in"><div class="qz-done"><h2 class="qz-q" id="qz-q" tabindex="-1">Got it.</h2><p class="qz-hint">Loading your result…</p></div></div>';
      location.assign(quiz.results[result].url);
      return;
    }
    if (quiz.type === "match") {
      var ranked = match(state.answers);
      RNF.track("quiz_complete", { q: quiz.id, r: ranked[0].product.id });
      RNF.store.set("rnf:match", JSON.stringify(state.answers));
      close();
      showMatches(ranked, state.answers);
    }
  }

  // ---------- provider matching (published at /how-we-rank) ----------
  var providers = (function () {
    var p = document.getElementById("providers-data");
    return p ? JSON.parse(p.textContent) : null;
  })();
  var FORMAT = (providers && providers.formats) || { tablet: "Tablet you swallow", chewable: "Chewable", sublingual: "Dissolves under the tongue", odt: "Melts in the mouth" };
  // A "dissolves in the mouth" answer fits under-the-tongue and melt-in-the-mouth products alike.
  function formatFits(want, have) { return want === have || (want === "sublingual" && have === "odt"); }
  function approved(prod) { return prod.fda === "fda-generic" || prod.fda === "fda-brand"; }
  function money(n) { return "$" + (n % 1 ? n.toFixed(2) : n); }
  function rng(r) { return !r ? "Not published" : r.high == null ? "From " + money(r.low) : r.low === r.high ? "~" + money(r.low) : money(r.low) + "–" + money(r.high); }

  function scoreProduct(pr, prod, a) {
    var w = quiz.scoring, s = 0, why = [], miss = [];
    var dose = prod.perDose || pr.perDose;
    if (a.dosing !== "any" && prod.dosing.indexOf(a.dosing) !== -1) {
      s += w.dosing; why.push(a.dosing === "daily" ? "Has a daily option" : "Taken as needed, before sex");
    }
    if (a.format !== "any") {
      if (formatFits(a.format, prod.format)) { s += w.format; why.push(FORMAT[prod.format] + ", as you prefer"); }
    }
    if (a.fda === "fda") {
      if (approved(prod)) { s += w.fdaMatch; why.push(prod.fda === "fda-brand" ? "Brand-name and FDA-approved, as you asked" : "FDA-approved generic, as you asked"); }
      else { s += w.fdaMiss; miss.push("Compounded, so it doesn’t meet your FDA-approved-only choice"); }
    } else if (a.fda === "unsure" && approved(prod)) {
      s += w.fdaUnsure; why.push(prod.fda === "fda-brand" ? "FDA-approved brand, the most studied route" : "FDA-approved generic, the most studied route");
    }
    var cap = { "under-40": 40, "40-100": 100 }[a.budget];
    if (cap) {
      if (pr.monthly.low <= cap) { s += w.budgetFit; why.push("Plans start around " + money(pr.monthly.low) + "/month, inside your budget"); }
      else { s += w.budgetMiss; miss.push("Plans start around " + money(pr.monthly.low) + "/month, above your budget"); }
    }
    if (a.priority === "price" && dose) {
      if (dose.low <= w.cheapDose) { s += w.price; why.push("One of the lowest prices per dose here"); }
      else if (dose.low <= w.midDose) { s += w.priceMid; }
    }
    if (a.priority === "speed" && prod.fast) { s += w.speed; why.push(pr.fastOnset); }
    if (a.priority === "care") {
      var c = pr.ongoingCare.level === 2 ? w.care : pr.ongoingCare.level === 1 ? w.careSome : 0;
      if (c) { s += c; why.push(pr.ongoingCare.note); }
    }
    if (a.priority === "strength" && prod.multi) { s += w.strength; why.push("Multi-ingredient blend (" + prod.actives.join(" + ") + ")"); }
    if (a.pe === "yes" && pr.pe.offered) { s += w.pe; why.push(pr.pe.note); }
    return { score: s, why: why, miss: miss };
  }

  function match(ans) {
    var a = {};
    quiz.questions.forEach(function (q) { a[q.id] = (ans[q.id] || [])[0]; });
    var best = providers.providers.map(function (pr) {
      var top = null;
      pr.products.forEach(function (prod) {
        if (prod.use === "pe") return; // lasting-longer-only products aren't ED treatments
        var r = scoreProduct(pr, prod, a);
        if (!top || r.score > top.score) top = { provider: pr, product: prod, score: r.score, why: r.why, miss: r.miss };
      });
      return top;
    });
    function low(x) { var d = x.product.perDose || x.provider.perDose; return d ? d.low : 999; }
    best.sort(function (x, y) { return y.score - x.score || low(x) - low(y) || (x.provider.name < y.provider.name ? -1 : 1); });
    return best;
  }

  function showMatches(ranked, ans, quiet) {
    var box = document.getElementById("match-results");
    if (!box) return;
    var top = ranked.slice(0, 3), rest = ranked.slice(3);
    var cards = top.map(function (m, i) {
      var pr = m.provider, prod = m.product;
      var href = RNF.withSource("/go/" + pr.id + "?q=" + quiz.id + "&r=" + prod.id + "&p=match-" + (i + 1));
      var why = m.why.length ? m.why.slice(0, 3) : [pr.bestFor];
      return '<article class="card match' + (i === 0 ? " feature" : "") + '">' +
        '<div class="top"><span class="badge rank">' + (i === 0 ? "#1 match for you" : "Match #" + (i + 1)) + '</span><span class="tag">Sponsored</span></div>' +
        "<h3>" + esc(pr.name) + "</h3>" +
        '<p class="product">Best fit: ' + esc(prod.name) + " · " + esc(FORMAT[prod.format]) + "</p>" +
        "<div>" + (prod.fda === "fda-generic" ? '<span class="badge fda">FDA-approved generic</span>' : prod.fda === "fda-brand" ? '<span class="badge brand">Brand name · FDA-approved</span>' : '<span class="badge comp">Compounded · not FDA-approved</span>') + "</div>" +
        '<ul class="why">' + why.map(function (w) { return "<li>" + esc(w) + "</li>"; }).join("") + "</ul>" +
        m.miss.slice(0, 2).map(function (x) { return '<p class="miss"><strong>Heads-up:</strong> ' + esc(x) + "</p>"; }).join("") +
        '<p class="price">Per dose: <strong>' + rng(prod.perDose || pr.perDose) + "</strong>" + ("monthly" in prod && !prod.monthly ? "" : " · Per month: <strong>" + rng(prod.monthly || pr.monthly) + "</strong>") + "</p>" +
        '<p class="checked">Price ranges checked ' + esc(box.getAttribute("data-checked")) + ". Final price is set by " + esc(pr.name) + ".</p>" +
        '<a class="btn ' + (i === 0 ? "btn-blue" : "btn-line") + ' btn-block" href="' + esc(href) + '" rel="sponsored nofollow">See ' + esc(pr.name) + " →</a>" +
        "</article>";
    }).join("");
    box.innerHTML =
      '<span class="sticker">Your matches</span>' +
      '<h2 id="match-h" tabindex="-1">Your top 3</h2>' +
      '<p class="sub">Ranked by how well each service fits your answers, using the method on <a href="/how-we-rank">How we rank</a>. Commission never changes the order.</p>' +
      '<div class="matches three">' + cards + "</div>" +
      '<p class="disclose">Sponsored: we may earn a commission if you sign up through these buttons. A licensed clinician decides whether any prescription is right for you.</p>' +
      (rest.length ? '<p class="note">Also checked: ' + rest.map(function (m) { return esc(m.provider.name); }).join(", ") + '. See every service side by side on the <a href="/compare">comparison page</a>.</p>' : "") +
      '<div class="btns"><a class="btn btn-dark" href="/compare">Compare all services</a></div>';
    box.hidden = false;
    bindStarts(box);
    var h = document.getElementById("match-h");
    if (quiet) return;
    h.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    h.focus({ preventScroll: true });
  }

  function bindStarts(root) {
    var b = (root || document).querySelectorAll("[data-quiz-start]");
    for (var i = 0; i < b.length; i++) { b[i].addEventListener("click", open); b[i].hidden = false; }
  }
  bindStarts();
  var hideNoJs = document.querySelectorAll("[data-nojs]");
  for (var h = 0; h < hideNoJs.length; h++) hideNoJs[h].hidden = true;

  // A match quiz finished earlier in this visit: show those matches again after a reload.
  if (quiz.type === "match" && providers) {
    var saved = RNF.store.get("rnf:match");
    if (saved) { try { state.answers = JSON.parse(saved); var r = match(state.answers); showMatches(r, state.answers, true); } catch (e) {} }
  }
  // Every link to a quiz goes straight to its first question: /quiz/x#start from our own pages,
  // and /quiz/x?s=tt from social bios (site.js records the tag, then tidies the URL).
  if (location.hash === "#start" || RNF.fromSocialLink) open();
  else document.documentElement.classList.remove("qz-pending");
  // A quiz link clicked while already on this quiz's page only changes the #hash, so open from here too.
  window.addEventListener("hashchange", function () { if (location.hash === "#start" && !overlay) open(); });
})();
