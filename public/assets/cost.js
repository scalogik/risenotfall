/* Rise Not Fall: ED medication cost calculator.
   The page ships with the starting table already rendered (site/cost/calc.mjs), so it works without
   this script. Here we show the form and re-render the same markup when an input changes.
   Keep the markup and wording in step with site/cost/calc.mjs. The inputs are never stored or sent;
   the first change on a page only adds 1 to an anonymous "calculator used" daily count (site.js). */
(function () {
  "use strict";
  var blocks = document.querySelectorAll("[data-calc]");
  for (var b = 0; b < blocks.length; b++) setup(blocks[b]);

  function setup(root) {
    var dataEl = root.querySelector('script[type="application/json"]');
    if (!dataEl) return;
    var D;
    try { D = JSON.parse(dataEl.textContent); } catch (e) { return; }
    var form = root.querySelector(".calc-form");
    var list = root.querySelector(".calc-list");
    var sum = root.querySelector(".calc-summary");
    var usesField = root.querySelector("[data-uses]");
    var dailyNote = root.querySelector("[data-daily]");
    var range = form.querySelector('input[name="uses"]');
    var out = form.querySelector("output");
    form.hidden = false;
    form.addEventListener("submit", function (e) { e.preventDefault(); });
    var used = false;
    function changed() {
      if (!used && window.RNF) { used = true; window.RNF.track("calc_use"); }
      draw();
    }
    form.addEventListener("input", changed);
    form.addEventListener("change", changed);

    function state() {
      return {
        med: form.elements.med.value,
        uses: parseInt(range.value, 10) || D.uses,
        comp: form.elements.comp.checked,
        mix: form.elements.mix.checked
      };
    }
    function draw() {
      var s = state();
      var daily = D.meds[s.med].dosing === "daily";
      usesField.hidden = daily;
      dailyNote.hidden = !daily;
      out.textContent = s.uses;
      var rows = D.options
        .filter(function (o) { return o.med === s.med && (o.type !== "compounded" || s.comp) && (o.type !== "mix" || s.mix); })
        .sort(function (a, b) { return a.perDose.low - b.perDose.low; });
      list.innerHTML = rows.map(function (o) { return rowHtml(o, s.uses); }).join("");
      sum.innerHTML = summary(s.med, s.uses);
      if (window.RNF) window.RNF.decorate(list);
    }

    // ---------- mirrored from site/cost/calc.mjs ----------
    function usesFor(med, uses) { return D.meds[med].dosing === "daily" ? 30 : uses; }
    function dollars(n) { return n >= 100 ? "$" + Math.round(n).toLocaleString("en-US") : n >= 10 ? "$" + Math.round(n) : "$" + n.toFixed(2); }
    function perDoseText(n) { return "$" + (Number.isInteger(n) ? n : n.toFixed(2)); }
    function span(r, f) { f = f || dollars; return r.high == null ? "From " + f(r.low) : r.low === r.high ? f(r.low) : f(r.low) + "–" + f(r.high); }
    function times(r, k) { return { low: r.low * k, high: r.high == null ? null : r.high * k }; }
    function monthly(o, uses) { return times(o.perDose, usesFor(o.med, uses)); }
    function esc(s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
    function badge(o) {
      if (o.type === "compounded" || o.type === "mix") return '<span class="badge comp">Compounded · not FDA-approved</span>';
      if (o.brand) return '<span class="badge brand">Brand name</span>';
      return '<span class="badge fda">FDA-approved generic</span>';
    }
    function rowHtml(o, uses) {
      var m = monthly(o, uses);
      var act = o.provider
        ? '<a class="btn btn-blue" href="/go/' + o.provider + '?q=cost&amp;p=calc" rel="sponsored nofollow">Visit ' + esc(o.providerName) + '</a><span class="tag">Sponsored</span>'
        : '<span class="calc-rx">Needs a prescription</span>';
      return '<li class="calc-row">' +
        '<div class="calc-what"><span class="calc-name">' + esc(o.name) + '</span><span class="calc-where">' + esc(o.where) + "</span>" + badge(o) + "</div>" +
        '<div class="calc-cost"><span class="calc-month"><strong>' + span(m) + '</strong> a month</span><span class="calc-sub">' + span(o.perDose, perDoseText) + " a dose · " + span(times(m, 12)) + " a year</span></div>" +
        '<div class="calc-act">' + act + "</div>" +
        '<p class="calc-note">' + esc(o.note) + "</p></li>";
    }
    function summary(medId, uses) {
      var m = D.meds[medId];
      var n = usesFor(medId, uses);
      var when = m.dosing === "daily" ? "Taken daily" : "At " + n + " " + (n === 1 ? "time" : "times") + " a month";
      var retail = D.options.filter(function (o) { return o.med === medId && o.type === "retail"; })[0];
      var online = D.options.filter(function (o) { return o.med === medId && (o.type === "online-generic" || o.type === "brand-online"); });
      var s = when + ", " + m.short + " costs about <strong>" + span(monthly(retail, uses)) + "</strong> a month at a pharmacy, plus the visit for a prescription";
      if (online.length) {
        var lo = Math.min.apply(null, online.map(function (o) { return o.perDose.low; }));
        var hi = Math.max.apply(null, online.map(function (o) { return o.perDose.high == null ? o.perDose.low : o.perDose.high; }));
        s += ", or <strong>" + span(times({ low: lo, high: hi }, n)) + "</strong> through an online service we cover";
      }
      s += ".";
      if (m.generic) {
        var g = D.options.filter(function (o) { return o.med === m.generic && o.type === "retail"; })[0];
        var gs = D.meds[m.generic].short;
        s += " " + gs.charAt(0).toUpperCase() + gs.slice(1) + " has the same active ingredient and costs about <strong>" + span(monthly(g, uses)) + "</strong> a month at a pharmacy.";
      }
      return s;
    }
  }
})();
