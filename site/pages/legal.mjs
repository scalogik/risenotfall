// About, contact, privacy, terms and affiliate disclosure.
import { pageNode, crumbsNode, niceDate, ADDRESS_HTML } from "../layout.mjs";

const BIZ = "Scalogik LLC";
const EMAIL = `<a href="mailto:contact@risenotfall.com">contact@risenotfall.com</a>`;
const STATE = "Wyoming";
const UPDATED = "2026-12-17"; // bump when a policy changes

function legal(path, name, title, description, inner) {
  return {
    path,
    title,
    description,
    jsonld: [pageNode({ path, name, description, about: false }), crumbsNode(path, [[name, path]])],
    body: `
<section class="hero">
  <div class="wrap narrow">
    <h1>${name}</h1>
    <p class="note">Last updated ${niceDate(UPDATED)}</p>
  </div>
</section>
<section class="section-tight">
  <div class="wrap narrow prose">
${inner.trim()}
  </div>
</section>`,
  };
}

export function pages() {
  return [
    legal(
      "/about",
      "About",
      "About us: who we are and how we work | Rise Not Fall",
      "Rise Not Fall is an independent, judgment-free guide to erectile dysfunction and US telehealth treatment. Who runs it, how we write and how we earn.",
      `
<p class="lead" style="font-size:1.15rem">Rise Not Fall is a judgment-free place for men to figure out what’s going on with erections and what to do about it, without the awkwardness.</p>
<h2>What we do</h2>
<ul>
  <li><strong>Quizzes</strong> that help you understand your situation, written by us, not borrowed from clinical questionnaires.</li>
  <li><strong>Straight answers</strong> to the questions men actually ask, written from public medical guidance with sources on the page.</li>
  <li><strong>Honest comparisons</strong> of US telehealth services, with dated prices and clear labels for compounded products.</li>
</ul>
<h2>Who runs it</h2>
<p>Rise Not Fall is run by ${BIZ}, an independent publisher. We aren’t owned by, and don’t own, any telehealth company or pharmacy.</p>
${ADDRESS_HTML}
<h2>How we write</h2>
<p>We don’t have a medical reviewer yet, so we don’t claim to be doctor-reviewed. Our health content is based on public guidance from the US National Institutes of Health, the American Urological Association, the FDA and peer-reviewed studies, and each page lists its sources. When a fact changes, we update the page and its date.</p>
<p>We don’t diagnose or treat anyone. Prescription treatment always needs a licensed clinician’s approval, and the services we cover include that consultation.</p>
<h2>How we earn</h2>
<p>Some services pay us a commission when someone signs up through our links. It never decides what we recommend or in what order. The details are in <a href="/how-we-rank">How we rank</a> and our <a href="/affiliate-disclosure">affiliate disclosure</a>.</p>
<h2>Privacy</h2>
<p>No accounts, no cookies and no ad trackers. Quiz answers stay on your device. Read the <a href="/privacy">privacy policy</a>.</p>
<p>Questions or corrections? <a href="/contact">Get in touch</a>.</p>`,
    ),
    legal(
      "/contact",
      "Contact",
      "Contact us | Rise Not Fall",
      "How to reach Rise Not Fall about corrections, out-of-date prices, partnerships or privacy. We can’t give personal medical advice by email.",
      `
<p class="lead" style="font-size:1.15rem">Email us at ${EMAIL}. We read everything and reply to most messages within a few working days.</p>
<h2>Good reasons to write</h2>
<ul>
  <li><strong>Corrections.</strong> Spotted an error or a price that’s changed? Tell us which page and what’s wrong, ideally with a link to the source. We fix mistakes quickly and update the page date.</li>
  <li><strong>Privacy questions.</strong> We don’t hold personal data about visitors, but we’re happy to explain what we do and don’t collect.</li>
  <li><strong>Providers and partnerships.</strong> Telehealth services can send corrections to their facts. We don’t sell placements or rankings.</li>
  <li><strong>Feedback on the quizzes.</strong> If a question felt confusing or a result didn’t fit, we want to know.</li>
</ul>
<h2>What we can’t help with</h2>
<p>We can’t give personal medical advice, diagnose anything or help with an order placed with a telehealth service. For questions about a prescription, contact the service that prescribed it, your doctor or a pharmacist.</p>
<p class="callout"><strong>Need help now?</strong> If you have chest pain, an erection lasting more than 4 hours, or sudden loss of vision or hearing, call 911 or get urgent care.</p>
<p>Please don’t send health details by email. We don’t need them to answer your question.</p>
<h2>Postal address</h2>
${ADDRESS_HTML}
<p>Email is the fastest way to reach us.</p>`,
    ),
    legal(
      "/privacy",
      "Privacy policy",
      "Privacy policy: we collect very little | Rise Not Fall",
      "Rise Not Fall has no accounts, cookies or ad trackers. Quiz answers stay on your device. Here’s the little we do count, and what affiliate links pass on.",
      `
<p class="callout lime"><strong>The short version:</strong> no accounts, no cookies, no ad pixels, no third-party analytics. Your quiz answers stay in your browser. We count anonymous daily totals (like “12 clicks to Hims from TikTok today”) that can’t be linked to you. If you sign up for the newsletter, we keep your email address until you unsubscribe.</p>
<p>This policy covers risenotfall.com, run by ${BIZ} (“we”). Questions: ${EMAIL}, or write to us at:</p>
${ADDRESS_HTML}
<h2>What stays in your browser</h2>
<p>To make the quizzes work, your browser keeps a few things in <em>session storage</em> on your device. It is deleted when you close the tab. We never receive it.</p>
<ul>
  <li>Your answers while you take a quiz, and your match-quiz answers so your matches still show if you reload the page.</li>
  <li>The name of your latest quiz result, so a result page knows it’s yours.</li>
  <li>A short tag for the social channel that sent you, such as “tt” for TikTok.</li>
  <li>A short label for where this visit came from, such as “search:google”, “inapp:tiktok” or “direct”, and a note that the visit has already been counted. Your browser works the label out from the page that linked here; we receive only the label, never that page’s address.</li>
</ul>
<h2 id="counts">What we count on our server</h2>
<p>We keep anonymous daily totals. Each one is a number added to a row for that day, such as “visits from Google search that started on /compare: 14”. There is no record of individual visits. We count:</p>
<ul>
  <li><strong>Visits</strong> (the first page you open in a browser tab), by where the visit came from (a channel tag, a TikTok or Instagram in-app browser, a search engine, another website’s name, or direct) and the page it started on.</li>
  <li><strong>Visits by country and device type</strong>: the country code Cloudflare already sees for every request, and “mobile”, “tablet” or “desktop” worked out from your browser’s user agent at the moment of the visit. These are counted separately from the source and page, so the totals can’t be combined into a picture of one visit.</li>
  <li><strong>Page views</strong>, by page address (without anything after “?” or “#”).</li>
  <li><strong>Quiz activity</strong>: quizzes started, how many people reached each question number (not their answers), quizzes completed, and result pages viewed, by quiz, result name and source.</li>
  <li><strong>Affiliate clicks</strong>, by service, the page the button was on, quiz, result, button position and source.</li>
  <li><strong>Other uses</strong>: newsletter signups by page (a count only; your address is stored separately, see below), and uses of the cost calculator by page (not what you entered).</li>
</ul>
<p>To count only people, not bots, we leave out requests whose browser says it’s a bot or automated, and requests from cloud data-centre networks (such as Amazon Web Services or Google Cloud), which we recognise by the network number Cloudflare already sees for every request. We only keep a daily total of how many requests were left out. VPN and iCloud Private Relay users are still counted.</p>
<p>We don’t store IP addresses, user agents, network numbers, quiz answers, calculator inputs, cookies or any identifier, so the totals can’t be linked to you or to each other. We don’t count unique visitors, returning visitors or time on page, because that would mean tracking you.</p>
<p>The totals are kept in two databases we run on Cloudflare: this site’s own, and our central analytics database, which holds the same kind of totals for each of our websites so we can read them in one place. Our site’s server passes each count to it directly inside our Cloudflare account; your browser never connects to it, and nothing goes to Google, ad networks or any other third party. Your newsletter address is never sent to the analytics database.</p>
<h2>What affiliate links pass on</h2>
<p>Buttons marked Sponsored go through our own short link (/go/…) and then to the service’s affiliate network. The link carries five labels so we can see which pages are useful: channel, quiz or page, a short code for the quiz result (not its name), button position, and a random click number. It never includes your answers or anything that identifies you. Once you reach the service’s site, its own privacy policy applies, including to anything you give it when you sign up.</p>
<h2>Hosting and security</h2>
<p>The site is hosted by Cloudflare. Like any web host, Cloudflare processes technical data such as IP addresses to deliver pages and block attacks, under its <a href="https://www.cloudflare.com/privacypolicy/" target="_blank" rel="noopener">privacy policy</a>. We don’t copy that data into our database.</p>
<h2 id="newsletter">Newsletter</h2>
<p>If you sign up for our newsletter, and only then, we store:</p>
<ul>
  <li>your email address;</li>
  <li>which newsletter you chose and the page you signed up on (it’s set by that page, or by you; never by your quiz answers);</li>
  <li>the exact wording you agreed to and when;</li>
  <li>a random code used in confirmation and unsubscribe links;</li>
  <li>when we sent your confirmation email, and when you confirmed;</li>
  <li>which welcome email you’re up to, and when the next one is due.</li>
</ul>
<p>We use your email only to send the newsletter. We send one confirmation email first, and nothing else until you tap the button in it. After you confirm, you get a short series of welcome emails for the newsletter you chose (five emails over one to two weeks), then our occasional newsletter. If you don’t confirm within 7 days of that email, we delete your address. We never sell or share your address.</p>
<p>Emails are sent through Amazon Simple Email Service (Amazon Web Services), which handles your address only to deliver them. If an email to you bounces permanently, or you mark one as spam, Amazon tells us and we delete your address. We don’t track whether you open our emails or which links you click. Links back to this site carry a short tag (<code>?s=em</code>) so we can count visits from email in the same anonymous daily totals as everything else.</p>
<p>Every newsletter email has an unsubscribe link (and your mail app may show a one-tap unsubscribe button) that deletes your address from our list straight away, or you can email ${EMAIL} to be removed.</p>
<h2>Analytics</h2>
<p>We don’t use Google Analytics, any other third-party analytics service, or advertising pixels. Our own cookie-less counting is described above under <a href="#counts">What we count on our server</a>. If we change what we count, we’ll update this page first.</p>
<h2>Your rights</h2>
<p>US privacy laws, including state health-data laws such as Washington’s My Health My Data Act, give you rights over personal and consumer health data, such as access and deletion. Because we don’t collect data that identifies you, there is usually nothing to request, but you can contact us any time.</p>
<h2>Children</h2>
<p>This site is for adults. It isn’t meant for anyone under 18.</p>
<h2>Changes</h2>
<p>If we change what we collect, we’ll update this page and the date at the top before the change goes live.</p>`,
    ),
    legal(
      "/terms",
      "Terms of use",
      "Terms of use | Rise Not Fall",
      "The rules for using risenotfall.com: general information only, not medical advice, how affiliate links work and the limits of our responsibility.",
      `
<p>These terms apply to your use of risenotfall.com, run by ${BIZ} (“we”). By using the site, you agree to them.</p>
<h2>Information, not medical advice</h2>
<p>Everything on this site, including quizzes and their results, is general information. It is not medical advice, a diagnosis or a recommendation to take any medicine. It doesn’t create a doctor–patient relationship. Always talk to a licensed clinician about your health. Prescription treatment requires a clinician’s approval, and only they can decide whether a medicine is safe for you.</p>
<p>If you have chest pain, an erection lasting more than 4 hours, or sudden loss of vision or hearing, call 911 or get urgent care.</p>
<h2>Third-party services and affiliate links</h2>
<p>We link to telehealth services we don’t own or control. Some links are affiliate links, marked Sponsored, and we may earn a commission if you sign up. Your relationship with any service, including prices, prescriptions, billing and delivery, is with that service under its own terms. We aren’t responsible for their products, services or content.</p>
<h2>Accuracy</h2>
<p>We work hard to keep facts and prices right and show when they were last checked, but providers change products and prices often. Check the details on the provider’s site before you buy. If you spot an error, please <a href="/contact">tell us</a>.</p>
<h2>Who the site is for</h2>
<p>The site is for adults in the United States. Services we list may not be available in every state.</p>
<h2>Our content</h2>
<p>The text, quizzes, design and logo are ours. You’re welcome to share links and result pages. Please don’t copy our content wholesale or use it for commercial purposes without permission.</p>
<h2>Limits of our responsibility</h2>
<p>The site is provided “as is”. To the extent the law allows, we aren’t liable for any loss or harm from using it or from relying on its content, or from your dealings with any third-party service.</p>
<h2>Changes and governing law</h2>
<p>We may update these terms, and the date at the top will change when we do. These terms are governed by the laws of ${STATE}, USA. Questions: ${EMAIL}, or by post to:</p>
${ADDRESS_HTML}`,
    ),
    legal(
      "/affiliate-disclosure",
      "Affiliate disclosure",
      "Affiliate disclosure: how we earn | Rise Not Fall",
      "Some links on Rise Not Fall are affiliate links. Here’s which ones, how we’re paid, and why commission never changes our rankings or descriptions.",
      `
<p class="callout lime"><strong>In short:</strong> some links on this site are affiliate links, marked <strong>Sponsored</strong>. If you sign up through one, we may earn a commission at no extra cost to you. It never changes what we recommend or in what order.</p>
<h2>Which links</h2>
<p>Every button or link that sends you to a telehealth service and can earn us money is labeled Sponsored. These links go through a short address on our site (starting /go/) before reaching the service.</p>
<h2>How we’re paid</h2>
<p>We work with affiliate networks, including Katalys and Everflow, and directly with some services. We’re usually paid when someone completes a purchase. Payment rates differ between services.</p>
<h2>How we keep it honest</h2>
<ul>
  <li>Rankings come only from your answers and our published method. See <a href="/how-we-rank">How we rank</a>.</li>
  <li>The scoring doesn’t know which services pay us or how much.</li>
  <li>We describe downsides as clearly as upsides, and always say when a product is compounded and not FDA-approved.</li>
  <li>No service can pay to be included, ranked higher or reviewed more kindly.</li>
  <li>Offers stay out of our explanations of health topics. They appear in clearly labeled match and comparison sections.</li>
</ul>
<h2>Why we do it</h2>
<p>Affiliate commissions pay for the site, so we can keep it free, ad-free and without paywalls or email gates.</p>
<p>This disclosure follows the US Federal Trade Commission’s guidance on endorsements. Questions? <a href="/contact">Contact us</a>.</p>`,
    ),
  ];
}
