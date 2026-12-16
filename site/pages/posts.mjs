// /posts: every article on the site, newest first. Today that's the head-to-head comparisons
// in site/vs/; add other article types to POSTS below as they're built.
import { esc, ARROW, pageNode, crumbsNode, niceDate, SITE, countWord } from "../layout.mjs";
import { VS } from "./vs.mjs";

export function pages(ctx) {
  const path = "/posts";
  const POSTS = VS.map((v) => ({
    url: `/compare/${v.slug}`,
    title: v.h1,
    text: v.card || v.description,
    date: v.updated,
    kind: "Comparison",
    cover: `/img/covers/${v.slug}.webp`,
  })).sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  const updated = POSTS[0]?.date;
  const n = ctx.providers.providers.length;
  const title = "All posts: ED treatment comparisons | Rise Not Fall";
  const description = "Every Rise Not Fall article, newest first: in-depth comparisons of US online ED services, with prices per dose, FDA status and a pick for every buyer.";
  const cards = POSTS.map(
    (p, i) => `<article class="post-card">
  <a href="${p.url}" class="post-link">
    <img src="${p.cover}" width="1200" height="630" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'}>
    <span class="post-body">
      <span class="post-meta"><span class="post-kind">${esc(p.kind)}</span> <time datetime="${p.date}">${niceDate(p.date)}</time></span>
      <span class="post-title">${esc(p.title)}</span>
      <span class="post-text">${esc(p.text)}</span>
      <span class="post-more">Read the comparison ${ARROW}</span>
    </span>
  </a>
</article>`,
  ).join("\n");
  return [
    {
      path,
      updated,
      title,
      description,
      ogTitle: "All posts from Rise Not Fall",
      ogImage: "/og/compare.png",
      ogImageAlt: "Rise Not Fall: ED treatment comparisons",
      jsonld: [
        pageNode({ path, name: "All posts", description, type: "CollectionPage", extra: { mainEntity: { "@id": `${SITE}${path}#list` } } }),
        {
          "@type": "ItemList",
          "@id": `${SITE}${path}#list`,
          name: "All posts",
          numberOfItems: POSTS.length,
          itemListElement: POSTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}${p.url}`, name: p.title })),
        },
        crumbsNode(path, [["All posts", path]]),
      ],
      body: `
<section class="hero">
  <div class="wrap">
    <span class="sticker">${POSTS.length} ${POSTS.length === 1 ? "post" : "posts"} · newest first</span>
    <h1>All posts</h1>
    <p class="lead">In-depth comparisons of the US online ED services men actually use: what each one sells, what it really costs per dose, which products are FDA-approved and which are compounded, and who each one suits.</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap">
    <div class="posts">
${cards}
    </div>
  </div>
</section>
<section class="section">
  <div class="wrap narrow prose">
    <h2>Start somewhere else</h2>
    <p>Not sure which services to compare? Our <a href="/compare">full comparison of all ${countWord(n)} services</a> puts prices, formats and FDA status side by side, with a pick for each need. Or let the <a href="/quiz/find-your-match#start">1-minute match quiz</a> rank them around your answers.</p>
    <p>Wondering what’s behind the problem first? Take the <a href="/quiz/physical-or-mental#start">“Physical or mental?” quiz</a> or the <a href="/quiz/performance-anxiety#start">“Beat the nerves” quiz</a>.</p>
    <h2>How we write these</h2>
    <p>Every comparison is checked against the providers’ own pages and published reviews that show when they checked, and lists its sources. We label compounded products as compounded, show prices as ranges with the date we checked them, and never let commission decide a pick. Read <a href="/how-we-rank">how we rank</a> and how we earn.</p>
    <p class="note">General information, not medical advice. Prescription treatment requires a licensed clinician’s approval. Never combine ED medicines with nitrates or poppers.</p>
  </div>
</section>`,
    },
  ];
}
