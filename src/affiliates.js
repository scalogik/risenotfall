// Affiliate base links, one per provider. The /go/<provider> redirect in src/worker.js reads this.
//
// To connect a provider, paste its tracking link from the network dashboard into `link`
// and set `network` to "katalys" or "everflow". Both networks take sub-IDs as sub1–sub5:
//   sub1 channel (tt, ig, fb, rd, qa, yt or "none")
//   sub2 quiz or page (physical-or-mental, find-your-match, compare, vs)
//   sub3 result, as a short code (see RESULT_CODES below), so no health label reaches the network
//   sub4 placement (result-1, match-2, table, card...)
//   sub5 random click ID (no personal data)
// While `link` is null, /go/ sends visitors to the provider's own site without tracking,
// and still counts the click.

export const AFFILIATES = {
  bluechew: { network: null, link: null, fallback: "https://bluechew.com/" },
  hims: { network: null, link: null, fallback: "https://www.hims.com/" },
  rugiet: { network: null, link: null, fallback: "https://www.rugiet.com/" },
  braverx: { network: null, link: null, fallback: "https://braverx.com/" },
  "medvi-quad": { network: null, link: null, fallback: "https://quad.medvi.org/" },
  ro: { network: null, link: null, fallback: "https://ro.co/" },
  "rex-md": { network: null, link: null, fallback: "https://rexmd.com/" },
  lemonaid: { network: null, link: null, fallback: "https://www.lemonaidhealth.com/" },
  mangorx: { network: null, link: null, fallback: "https://mangorx.com/" },
};

// Where a click can come from (sub2).
export const QUIZZES = ["physical-or-mental", "find-your-match", "performance", "performance-anxiety", "compare", "vs", "hub"];

// Result names are mapped to neutral codes before they leave the site (sub3).
// Keep codes stable once live: sales reports use them. Match-quiz results are product IDs,
// which are not health information, so they pass through unchanged.
export const RESULT_CODES = {
  "physical-or-mental": { overthinker: "pm1", "flow-check": "pm2", "mixed-signals": "pm3", "all-systems-go": "pm4" },
  performance: { sprinter: "pf1", maximizer: "pf2", "weekend-warrior": "pf3", "daily-driver": "pf4", overthinker: "pf5" },
  "performance-anxiety": { spectator: "pa1", "pressure-cooker": "pa2", "new-partner-nerves": "pa3", "bad-night-loop": "pa4" },
};

// Builds the outgoing URL for each network's sub-ID format.
export const NETWORKS = {
  katalys: (url, s) => setParams(url, { sub1: s.channel, sub2: s.quiz, sub3: s.result, sub4: s.placement, sub5: s.clickId }),
  everflow: (url, s) => setParams(url, { sub1: s.channel, sub2: s.quiz, sub3: s.result, sub4: s.placement, sub5: s.clickId }),
};

function setParams(base, params) {
  const u = new URL(base);
  for (const [k, v] of Object.entries(params)) if (v) u.searchParams.set(k, v);
  return u.toString();
}
