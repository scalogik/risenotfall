// ED medication cost calculator: options, estimates and the server-rendered starting state.
// public/assets/cost.js re-renders the same markup in the browser when the visitor changes an input,
// so keep the two in step (option fields, row markup, summary wording).
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { esc } from "../layout.mjs";

export const PRICES = JSON.parse(readFileSync(join(dirname(fileURLToPath(import.meta.url)), "prices.json"), "utf8"));
export const DEFAULT_USES = 4;

// Catches mistakes in prices.json before they reach a page (the build, and so the deploy, stops).
(function validate(P) {
  const bad = (m) => { throw new Error(`site/cost/prices.json: ${m}`); };
  const num = (v, where) => { if (typeof v !== "number" || !(v > 0)) bad(`${where} must be a positive number`); };
  const srcOk = (id, where) => { if (!P.sources[id]) bad(`${where}: source "${id}" is not in "sources"`); };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(P.checked)) bad(`"checked" must be YYYY-MM-DD`);
  if (!/^[A-Z][a-z]+ \d{4}$/.test(P.pharmacyCheck.month)) bad(`pharmacyCheck.month must look like "December 2026"`);
  srcOk(P.pharmacyCheck.source, "pharmacyCheck");
  if (P.pharmacyCheck.rows.length < 3) bad("pharmacyCheck needs at least 3 pharmacies");
  for (const r of P.pharmacyCheck.rows) { num(r.viagra, `pharmacyCheck ${r.name} viagra`); num(r.sildenafil, `pharmacyCheck ${r.name} sildenafil`); }
  for (const r of P.retail) {
    if (!P.meds[r.med]) bad(`retail: unknown med "${r.med}"`);
    if (r.fromPharmacyCheck) continue;
    for (const side of ["low", "high"]) {
      const q = r[side];
      if (!q) bad(`retail ${r.med}: missing "${side}"`);
      num(q.price, `retail ${r.med} ${side}.price`); num(q.qty, `retail ${r.med} ${side}.qty`);
      if (!q.who || !q.what) bad(`retail ${r.med} ${side}: needs "who" and "what"`);
      srcOk(q.source, `retail ${r.med} ${side}`);
    }
    if (r.low.price / r.low.qty > r.high.price / r.high.qty) bad(`retail ${r.med}: low per tablet is above high`);
  }
  for (const [k, q] of Object.entries(P.otherQuotes)) { num(q.price, `otherQuotes ${k}`); srcOk(q.source, `otherQuotes ${k}`); }
  for (const b of P.brandOnline) { num(b.perDose.low, `brandOnline ${b.med}`); if (b.perDose.high < b.perDose.low) bad(`brandOnline ${b.med}: high below low`); b.sources.forEach((id) => srcOk(id, `brandOnline ${b.med}`)); }
  for (const [pid, meds] of Object.entries(P.providerOverrides)) for (const [m, o] of Object.entries(meds)) { num(o.low, `providerOverrides ${pid} ${m}`); if (o.high < o.low) bad(`providerOverrides ${pid} ${m}: high below low`); o.sources.forEach((id) => srcOk(id, `providerOverrides ${pid} ${m}`)); }
  for (const [id, s] of Object.entries(P.sources)) if (!s.title || !/^https:\/\//.test(s.url)) bad(`source "${id}" needs a title and an https url`);
})(PRICES);

const TYPE = {
  retail: { where: "Retail pharmacy, cash price" },
  "brand-online": {},
  "online-generic": {},
  compounded: {},
  mix: {},
};

// Every option the calculator can show, for every medication.
export function buildOptions(ctx) {
  const P = PRICES;
  const out = [];
  const src = (ids) => ids.map((id) => P.sources[id]).filter(Boolean);
  for (const r of P.retail) {
    const { perDose, note, sources } = retailPrice(r);
    out.push({ med: r.med, type: "retail", name: r.name, where: TYPE.retail.where, perDose, note, brand: P.meds[r.med].kind === "brand", sources: src(sources) });
  }
  for (const b of P.brandOnline) {
    const pr = ctx.provider(b.provider);
    out.push({ med: b.med, type: "brand-online", name: b.name, where: `${pr.name}, online`, provider: pr.id, providerName: pr.name, perDose: b.perDose, note: b.note, brand: true, sources: src(b.sources) });
  }
  for (const pr of ctx.providers.providers) {
    for (const x of pr.products) {
      for (const [medId, m] of Object.entries(P.meds)) {
        if (x.fda === "fda-brand" || x.use === "pe") continue; // brand prices live in prices.json (brandOnline)
        if (m.kind !== "generic" || !x.actives.includes(m.active) || !x.dosing.includes(m.dosing)) continue;
        const ov = P.providerOverrides[x.id]?.[medId];
        const perDose = ov ? { low: ov.low, high: ov.high } : x.perDose;
        if (!perDose) continue;
        const multi = x.multi ?? x.actives.length > 1;
        const type = x.fda === "fda-generic" ? "online-generic" : multi ? "mix" : "compounded";
        const note =
          ov?.note ||
          (multi ? `Compounded mix: ${x.actives.join(" + ")}. Price per dose from ${pr.name}’s pages.` : `Price per dose from ${pr.name}’s pages.`);
        out.push({ med: medId, type, name: x.name, where: `${pr.name}, online`, provider: pr.id, providerName: pr.name, perDose, note, sources: ov ? src(ov.sources) : [] });
      }
    }
  }
  return out;
}

// ---------- retail prices ----------
// A quote is { price, qty, who, what, source }: `price` for `qty` tablets.
export const perTablet = (q) => Math.round((q.price / q.qty) * 100) / 100;
export const quoteMoney = (n) => (n >= 100 ? `$${Math.round(n).toLocaleString("en-US")}` : `$${Number.isInteger(n) ? n : n.toFixed(2)}`);
// "Ro’s top price without insurance is $83 a tablet (reported by X)"
export const quoteSentence = (q) => `${q.who}${/s$/.test(q.who) ? "’" : "’s"} ${q.what} is ${quoteText(q)}${q.via ? ` (reported by ${q.via})` : ""}`;
export const quoteText = (q) => (q.qty === 1 ? `${quoteMoney(q.price)} a tablet` : `${q.qty} tablets for ${quoteMoney(q.price)}`);

// Per-tablet range, note and sources for a retail row: from the pharmacy check table or from a low and a high quote.
export function retailPrice(r) {
  const P = PRICES;
  if (r.fromPharmacyCheck) {
    const pc = P.pharmacyCheck;
    const rows = [...pc.rows].sort((a, b) => a[r.fromPharmacyCheck] - b[r.fromPharmacyCheck]);
    const vals = rows.map((x) => x[r.fromPharmacyCheck]);
    const names = rows.map((x) => x.name);
    return {
      perDose: { low: Math.min(...vals), high: Math.max(...vals) },
      note: `Cash price per tablet at ${names.slice(0, -1).join(", ")} and ${names.at(-1)} (lowest to highest), ${pc.month}.`,
      sources: [pc.source],
    };
  }
  const side = (label, q) => `${label}: ${q.who}${q.via ? ` (via ${q.via})` : ""}, ${q.what}, ${quoteText(q)}.`;
  return {
    perDose: { low: perTablet(r.low), high: perTablet(r.high) },
    note: `${r.approximate ? "Approximate: sources disagree. " : ""}${side("Low end", r.low)} ${side("High end", r.high)}`,
    sources: [r.low.source, r.high.source],
  };
}

// ---------- formatting and estimates (mirrored in public/assets/cost.js) ----------
export const usesFor = (medId, uses) => (PRICES.meds[medId].dosing === "daily" ? 30 : uses);
const dollars = (n) => (n >= 100 ? `$${Math.round(n).toLocaleString("en-US")}` : n >= 10 ? `$${Math.round(n)}` : `$${n.toFixed(2)}`);
const perDoseText = (n) => `$${Number.isInteger(n) ? n : n.toFixed(2)}`;
export const span = (r, f = dollars) => (r.high == null ? `From ${f(r.low)}` : r.low === r.high ? f(r.low) : `${f(r.low)}–${f(r.high)}`);
export const times = (r, k) => ({ low: r.low * k, high: r.high == null ? null : r.high * k });
export const monthly = (o, uses) => times(o.perDose, usesFor(o.med, uses));
export { dollars, perDoseText };

function badge(o) {
  if (o.type === "compounded" || o.type === "mix") return `<span class="badge comp">Compounded · not FDA-approved</span>`;
  if (o.brand) return `<span class="badge brand">Brand name</span>`;
  return `<span class="badge fda">FDA-approved generic</span>`;
}

export function rowHtml(o, uses) {
  const m = monthly(o, uses);
  const act = o.provider
    ? `<a class="btn btn-blue" href="/go/${o.provider}?q=cost&amp;p=calc" rel="sponsored nofollow">Visit ${esc(o.providerName)}</a><span class="tag">Sponsored</span>`
    : `<span class="calc-rx">Needs a prescription</span>`;
  return `<li class="calc-row">
  <div class="calc-what"><span class="calc-name">${esc(o.name)}</span><span class="calc-where">${esc(o.where)}</span>${badge(o)}</div>
  <div class="calc-cost"><span class="calc-month"><strong>${span(m)}</strong> a month</span><span class="calc-sub">${span(o.perDose, perDoseText)} a dose · ${span(times(m, 12))} a year</span></div>
  <div class="calc-act">${act}</div>
  <p class="calc-note">${esc(o.note)}</p>
</li>`;
}

export function visible(options, medId, { comp = true, mix = false } = {}) {
  return options
    .filter((o) => o.med === medId && (o.type !== "compounded" || comp) && (o.type !== "mix" || mix))
    .sort((a, b) => a.perDose.low - b.perDose.low);
}

export function summary(options, medId, uses) {
  const m = PRICES.meds[medId];
  const n = usesFor(medId, uses);
  const when = m.dosing === "daily" ? "Taken daily" : `At ${n} ${n === 1 ? "time" : "times"} a month`;
  const retail = options.find((o) => o.med === medId && o.type === "retail");
  const online = options.filter((o) => o.med === medId && (o.type === "online-generic" || o.type === "brand-online"));
  let s = `${when}, ${m.short} costs about <strong>${span(monthly(retail, uses))}</strong> a month at a pharmacy, plus the visit for a prescription`;
  if (online.length) {
    const lo = Math.min(...online.map((o) => o.perDose.low));
    const hi = Math.max(...online.map((o) => o.perDose.high ?? o.perDose.low));
    s += `, or <strong>${span(times({ low: lo, high: hi }, n))}</strong> through an online service we cover`;
  }
  s += ".";
  if (m.generic) {
    const g = options.find((o) => o.med === m.generic && o.type === "retail");
    const gs = PRICES.meds[m.generic].short;
    s += ` ${gs[0].toUpperCase() + gs.slice(1)} has the same active ingredient and costs about <strong>${span(monthly(g, uses))}</strong> a month at a pharmacy.`;
  }
  return s;
}

const MED_ORDER = ["sildenafil", "viagra", "tadalafil", "tadalafil-daily", "cialis", "cialis-daily"];

// The calculator block. `med` is the preset; everything else comes from the options.
export function calculator(ctx, med, { heading = "Cost calculator", id = "calculator" } = {}) {
  const options = buildOptions(ctx);
  const uses = DEFAULT_USES;
  const rows = visible(options, med).map((o) => rowHtml(o, uses)).join("\n");
  const data = { meds: PRICES.meds, options: options.map(({ sources, ...o }) => o), uses, med };
  return `<section class="calc" id="${id}" aria-labelledby="${id}-h" data-calc>
  <div class="calc-head">
    <h2 id="${id}-h">${esc(heading)}</h2>
    <p class="note">Prices checked ${esc(niceShort(PRICES.checked))}. US dollars, no insurance.</p>
  </div>
  <form class="calc-form" hidden>
    <div class="calc-field"><label for="${id}-med">Medication</label>
      <select id="${id}-med" name="med">${MED_ORDER.map((k) => `<option value="${k}"${k === med ? " selected" : ""}>${esc(PRICES.meds[k].label)}</option>`).join("")}</select></div>
    <div class="calc-field" data-uses><label for="${id}-uses">How often a month</label>
      <div class="calc-range"><input type="range" id="${id}-uses" name="uses" min="1" max="20" step="1" value="${uses}"><output for="${id}-uses">${uses}</output></div></div>
    <p class="calc-daily note" data-daily hidden>Daily treatment: one dose a day, 30 a month.</p>
    <fieldset class="calc-toggles"><legend>Also show</legend>
      <label><input type="checkbox" name="comp" checked> Compounded versions</label>
      <label><input type="checkbox" name="mix"> Compounded mixes</label></fieldset>
  </form>
  <p class="calc-summary" aria-live="polite">${summary(options, med, uses)}</p>
  <ol class="calc-list">
${rows}
  </ol>
  <p class="note calc-how">Estimates multiply the price per dose by how often you’d use it. Plans and packs come in fixed sizes, so your bill can differ. Pharmacy prices don’t include the clinician visit you need for a prescription. Compounded products are made by pharmacies for individual patients and are not FDA-approved. Prices come from the sources listed on this page; each seller sets the final price. A clinician decides which medicine and dose are right for you.</p>
  ${ctx.jsonScript(`${id}-data`, data)}
</section>`;
}

function niceShort(iso) {
  const [y, mo, d] = iso.split("-").map(Number);
  return `${["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][mo - 1]} ${d}, ${y}`;
}

// Sources used by the calculator rows for one or more medications, de-duplicated, plus provider pages.
export function calcSources(ctx, meds) {
  const seen = new Set();
  const out = [];
  const add = (s) => { if (s && !seen.has(s.url)) { seen.add(s.url); out.push(s); } };
  for (const o of buildOptions(ctx)) if (meds.includes(o.med)) o.sources.forEach(add);
  return out;
}
