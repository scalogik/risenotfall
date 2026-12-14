// Shared builder for static quiz result pages (one page per result type).
// Layout, top to bottom: result name and one-line summary (with a share button), provider matches,
// optional practical techniques, then the explanation, related links and sources.
import { esc, ARROW, pageNode, crumbsNode, sourcesList, matchCard } from "./layout.mjs";

// "The Overthinker" -> "an Overthinker", "Mixed Signals" -> "Mixed Signals"
export function asIAm(name) {
  return name.replace(/^The ([AEIOU])/, "an $1").replace(/^The /, "a ");
}

/**
 * @param ctx   build context
 * @param q     { id, title, base, length }  the quiz; length reads "2-minute", "90-second"...
 * @param r     result: { id, name, title, description, lead, stats, matchIntro, matches, techniques?, body, next?, sources }
 * @param all   every result of this quiz (for "Other results")
 */
export function resultPage(ctx, q, r, all) {
  const path = `${q.base}/${r.id}`;
  const others = all.filter((x) => x.id !== r.id);
  const shareText = r.shareAs ? `${r.shareAs}. What’s yours?` : `I’m ${asIAm(r.name)}. What are you?`;
  const cards = r.matches.map((m, i) => matchCard({ ...m, providerData: ctx.provider(m.provider) }, i, { quiz: q.id, result: r.id, checked: ctx.providers.checked }));
  const techniques = r.techniques
    ? `
<section class="section">
  <div class="wrap">
    <h2>${esc(r.techniquesTitle || "Three things to try")}</h2>
    <div class="techniques">
${r.techniques.map(([t, d]) => `      <div class="card technique"><h3>${esc(t)}</h3><p>${d}</p></div>`).join("\n")}
    </div>
  </div>
</section>`
    : "";
  const next = r.next
    ? `<a class="row-link" href="${r.next.href}" style="margin:8px 0 24px"><span><span class="t">${esc(r.next.title)}</span><span class="d">${esc(r.next.desc)}</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>`
    : "";
  return {
    path,
    title: r.title,
    description: r.description,
    ogTitle: shareText,
    ogImage: `/og/${q.id}-${r.id}.png`,
    ogImageAlt: `${r.name}: a result from the ${q.title} quiz`,
    bodyData: { quiz: q.id, result: r.id },
    jsonld: [
      pageNode({ path, name: `${r.name}: ${q.title} quiz result`, description: r.description }),
      crumbsNode(path, [[`${q.title} quiz`, q.base], [r.name, path]]),
    ],
    body: `
<section class="hero hero-result dark on-dark">
  <div class="wrap">
    <p data-shared-result class="note">Someone shared this result? <a href="${q.base}#start">Take the ${q.length} quiz</a> to get your own.</p>
    <span class="sticker" data-own-result hidden>Your result</span>
    <h1>${esc(r.name)}</h1>
    <p class="lead">${esc(r.lead)}</p>
    <div class="result-actions"><button type="button" class="btn btn-lime" data-share data-share-text="${esc(shareText)}" hidden><span>Share my result</span></button><a class="btn btn-line" href="${q.base}#start">Retake</a></div>
  </div>
</section>
<section class="section matches-first">
  <div class="wrap">
    <h2>Your matches</h2>
    <p class="sub">${esc(r.matchIntro)}</p>
    <div class="matches ${r.matches.length === 3 ? "three" : "two"}">
${cards.join("\n")}
    </div>
    <p class="disclose">Sponsored: we may earn a commission if you sign up through these buttons. It never changes which services we show. A licensed clinician decides whether any prescription is right for you.</p>
    <a class="row-link" href="/quiz/find-your-match#start" style="margin-top:20px"><span><span class="t">Match on price and format</span><span class="d">The 1-minute “Which service fits me?” quiz ranks all five services for you.</span></span><span class="arrow" style="color:#fff">${ARROW}</span></a>
  </div>
</section>${techniques}
<section class="section">
  <div class="wrap narrow prose">
    <ul class="stats light" aria-label="Your result at a glance">${r.stats.map(([k, v]) => `<li><span class="k">${k}</span><span class="v">${v}</span></li>`).join("")}</ul>
${r.body.trim()}
    ${next}
    <h2>Other results</h2>
    <ul>
      ${others.map((o) => `<li><a href="${q.base}/${o.id}">${o.name}</a>: ${esc(o.lead.split(". ")[0])}.</li>`).join("\n      ")}
    </ul>
    <div class="btns"><a class="btn btn-dark" href="${q.base}#start">Retake the quiz</a><a class="btn btn-line" href="/compare">Compare all services</a></div>
    ${sourcesList(r.sources)}
    <p class="note">General information, not a diagnosis. Prescription treatment requires a licensed clinician’s approval. Never combine ED medicines with nitrates or poppers.</p>
  </div>
</section>`,
  };
}
