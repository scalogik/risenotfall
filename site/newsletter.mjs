// Newsletter signup block. Posts to /api/subscribe (src/worker.js), which stores the email with the
// consent wording and time. Works without JavaScript (plain form post); site.js upgrades it to an inline reply.
// Keep CONSENT in step with CONSENT_TEXT in src/worker.js: that exact wording is what gets recorded.
import { esc } from "./layout.mjs";

export const CONSENT = "Email me the Rise Not Fall newsletter, starting with a few welcome emails. I can unsubscribe any time.";

/**
 * @param segment  general | performance | confidence | straight-talk (the page chooses the list, never quiz answers)
 * @param choices  optional [[segment, label], ...]: the person picks their list themselves (radio, nothing preselected)
 * @param source   the page path, recorded with the signup
 */
export function newsletterForm({ segment = "general", choices, source, title, text }) {
  const list = choices
    ? `<fieldset class="nl-choice">
        <legend>What would help most?</legend>
${choices.map(([v, label], i) => `        <label><input type="radio" name="segment" value="${esc(v)}" required> <span>${esc(label)}</span></label>`).join("\n")}
      </fieldset>`
    : `<input type="hidden" name="segment" value="${esc(segment)}">`;
  return `<section class="section" id="newsletter">
  <div class="wrap">
    <form class="newsletter" data-newsletter method="post" action="/api/subscribe">
      <span class="sticker ink">Newsletter</span>
      <h2>${esc(title)}</h2>
      <p>${esc(text)}</p>
      ${list}
      <input type="hidden" name="source" value="${esc(source)}">
      <div class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>
      <label class="nl-label" for="nl-email">Email</label>
      <div class="nl-row">
        <input id="nl-email" type="email" name="email" required autocomplete="email" inputmode="email" placeholder="you@example.com">
        <button class="btn btn-dark" type="submit">Sign me up</button>
      </div>
      <label class="consent"><input type="checkbox" name="consent" value="yes" required> <span>${esc(CONSENT)} <a href="/privacy#newsletter">How we handle your email</a></span></label>
      <p class="nl-msg" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>`;
}
