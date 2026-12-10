# Rise Not Fall

Prototype of [risenotfall.com](https://risenotfall.com/): private, judgment-free information, tools and anonymous community support for erectile dysfunction.

It is a static site with no build step, no dependencies and no backend. Open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Netlify, Vercel, Cloudflare Pages).

## Files

| File | Purpose |
| --- | --- |
| `index.html` | The whole site: hero, private check-in quiz, treatment comparison table, sample community threads and trust section. Styles and script are inline. |
| `404.html` | Custom "page not found" page. Most static hosts serve it automatically. |
| `robots.txt` | Pre-launch crawler block. |
| `README.md` | This file. |

## Features

- **Quick exit** button in the header that replaces the page with google.com, so it doesn't stay in the back history.
- **Private check-in**: a five-question self-assessment that runs entirely in the browser. Nothing is stored or sent.
- **Treatment comparison** with a clearly labeled sponsored row and an affiliate disclosure.
- Accessible by default: visible focus styles, `aria-live` quiz updates, 48px touch targets and `prefers-reduced-motion` support.

## Before launch

- [ ] Remove `<meta name="robots" content="noindex, nofollow">` from `index.html`.
- [ ] Replace `robots.txt` with the launch version noted in its comments, and add `sitemap.xml`.
- [ ] Replace the prototype quiz questions with a validated screening tool and clinician-reviewed wording.
- [ ] Replace the `href="#"` on the sponsored "See current offer" link with the real affiliate URL.
- [ ] Replace the sample community threads with real content or remove them.
- [ ] Check that the "Medically reviewed" and "Sources shown" claims are true for every published page.

## Disclaimer

This site provides general information and peer support. It does not diagnose, treat or replace advice from a qualified healthcare professional.
