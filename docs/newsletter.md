# Newsletter on Amazon SES: how it works and how to switch it on

Status: built on branch `newsletter-ses`, tested locally against a mock SES. Not live until the steps below are done.

## How it works

```
Signup form ──▶ POST /api/subscribe ──▶ D1 (pending) ──▶ confirmation email (SES)
                                                              │ person taps "Yes, sign me up"
                                                              ▼
                                              /api/confirm (button) ──▶ D1 (confirmed)

src/newsletter/issues.js ──▶ Worker cron, every minute ──▶ SES ──▶ confirmed subscribers in the issue's segments
                                                           │
                       bounces + spam complaints ◀─────────┘ SNS ──▶ /api/ses-events ──▶ address deleted
```

- **Double opt-in.** Only confirmed subscribers get issues. The confirm link opens a page with a button. Email security scanners open links, and only a person should be able to say yes.
- **Expiry.** An unconfirmed address is deleted 7 days after its confirmation email. A repeat signup re-sends the confirmation at most once a day.
- **Issues** live in `src/newsletter/issues.js`, one entry each:
  - `draft` sends nothing.
  - `test` sends one copy to `NEWSLETTER_TEST_TO`.
  - `send` goes to the list, 20 a minute. It only goes out if the test was sent in an earlier deploy, and only once `POSTAL_ADDRESS` is set.
  - Each subscriber gets an issue at most once. Progress is kept as a cursor in `newsletter_runs`, with no record of who got what.
- **Unsubscribe.** Every issue has a footer link plus the `List-Unsubscribe` and `List-Unsubscribe-Post` headers that Gmail and Yahoo need for one-click unsubscribe. Unsubscribing deletes the row.
- **Bounces and complaints.** SES publishes them to the SNS topic `risenotfall-ses-events`. The Worker verifies SNS's signature, checks the topic is ours, and deletes the address. SES's own suppression list also blocks repeats.
- **When sending fails.** Throttling, outages, sandbox rejections and missing keys pause the run, and it retries next minute. No subscriber is ever deleted because a send failed.
- **Privacy.**
  - No open pixels and no click tracking.
  - Links back to the site carry `?s=em`, counted like other channels in the anonymous totals.
  - Email addresses never appear in logs.
- **Deploy gate.** `scripts/newsletter-check.mjs` runs in the Cloudflare build. A broken issue, a link to `/go/` or off-site, or a `send` issue without a postal address blocks the deploy.

Files: `src/newsletter/` (config, SES signing, SNS verification, rendering, issues, flow), `migrations/0003_newsletter_sending.sql`, `aws/newsletter-stack.yaml`.

## Switching it on (owner)

Do the steps in this order. Each one is safe on its own: nothing emails anyone until step 6, and nobody but you until step 7.

### 1. Database: run the migrations

Open the D1 console (risenotfall-db → Console): https://dash.cloudflare.com/?to=/:account/workers/d1

- If `SELECT COUNT(*) FROM subscribers;` gives an error, first paste and run `migrations/0002_subscribers.sql`.
- Then paste and run `migrations/0003_newsletter_sending.sql`, once.

### 2. Merge the branch

Say "merge the newsletter branch" in chat. The site deploys within a minute. Without AWS keys, signups keep waiting as pending, exactly as now.

### 3. AWS account

Done on 2026-12-15: a "Sign up for AWS (new)" project in **US East (Ohio), us-east-2**. That kind of account only runs SES and SNS in its home region, so everything here uses Ohio.

You need the **12-digit account ID of the project's own account**:
1. Open https://settings.aws.com.
2. Next to your project, click **AWS Console**.
3. Open the account menu at the top right of the console and copy the **Account ID**.

The "Management account ID" on the Projects page is usually the same number. If the console shows a different one, use the console's.

### 4. First two Worker secrets

Open the Worker's settings: https://dash.cloudflare.com/?to=/:account/workers/services/view/risenotfall/production/settings

Under **Variables and Secrets**, add two items, each of type **Secret**:

| Name | Value |
| --- | --- |
| `AWS_ACCOUNT_ID` | the 12-digit account ID |
| `NEWSLETTER_TEST_TO` | your own email address (every issue comes here first) |

Do this **before** step 5: AWS calls the site to confirm the bounce feed, and the site only answers when it knows your account ID.

### 5. Create the AWS resources in one go

1. Open CloudFormation in **US East (Ohio)**: https://us-east-2.console.aws.amazon.com/cloudformation/home?region=us-east-2#/stacks/create
2. Choose **Upload a template file** and pick `aws/newsletter-stack.yaml` from this repo. You can download it from GitHub: https://github.com/scalogik/risenotfall/blob/main/aws/newsletter-stack.yaml (use the download button).
3. Name the stack `risenotfall-newsletter` and keep the defaults.
4. Tick "I acknowledge that AWS CloudFormation might create IAM resources", then **Submit**.
5. Wait for `CREATE_COMPLETE`, then open the stack's **Outputs** tab.

The stack creates:
- the `risenotfall.com` sending identity, with DKIM and the `mail.risenotfall.com` bounce domain;
- the configuration set;
- the bounce/complaint topic and its link to the site;
- a user, `risenotfall-ses-sender`, that can only send email.

Check the link to the site worked: https://us-east-2.console.aws.amazon.com/sns/v3/home?region=us-east-2#/subscriptions
The `https://risenotfall.com/api/ses-events` row should say **Confirmed**. If it says "Pending confirmation", select it, choose **Request confirmation**, and make sure step 4 was done.

### 6. DNS records in Cloudflare

Open DNS records: https://dash.cloudflare.com/?to=/:account/:zone/dns/records

Add the records from the stack's Outputs:

| Type | Name | Value | Notes |
| --- | --- | --- | --- |
| CNAME | DkimRecord1 name (`xxxx._domainkey.risenotfall.com`) | its value (`xxxx.dkim.amazonses.com`) | **Proxy off (DNS only, grey cloud)** |
| CNAME | DkimRecord2 name | its value | DNS only |
| CNAME | DkimRecord3 name | its value | DNS only |
| MX | `mail` | `feedback-smtp.us-east-2.amazonses.com`, priority 10 | |
| TXT | `mail` | `v=spf1 include:amazonses.com ~all` | |
| TXT | `_dmarc` | `v=DMARC1; p=none; rua=mailto:contact@risenotfall.com` | Only if there's no `_dmarc` record yet. Gmail and Yahoo require one. |

Within about an hour, the identity page should show **Verified** for DKIM and the MAIL FROM domain: https://us-east-2.console.aws.amazon.com/ses/home?region=us-east-2#/identities/risenotfall.com

### 7. Sending keys

1. Open the sender user's keys: https://us-east-2.console.aws.amazon.com/iam/home#/users/details/risenotfall-ses-sender?section=security_credentials
2. Choose **Create access key**, then **Application running outside AWS**.
3. Add both values as **Secrets** on the Worker (same page as step 4):

| Name | Value |
| --- | --- |
| `AWS_ACCESS_KEY_ID` | the access key |
| `AWS_SECRET_ACCESS_KEY` | the secret access key |

From now on the Worker can send.

### 8. Test while SES is in the sandbox

A new SES account starts in the **sandbox**: it can only send to addresses you've verified, at most 200 a day.

1. Add your `NEWSLETTER_TEST_TO` address as a verified identity: https://us-east-2.console.aws.amazon.com/ses/home?region=us-east-2#/identities → **Create identity** → Email address. Then click the link AWS emails you.
2. Sign up on the site with that address. The confirmation email should arrive within a minute.

Signups from other people stay **pending** during the sandbox: they aren't lost. They get their confirmation emails automatically once production access is granted.

### 9. Request production access

Open https://us-east-2.console.aws.amazon.com/ses/home?region=us-east-2#/account and choose **Request production access**:
- Mail type: **Marketing**.
- Website: `https://risenotfall.com`.
- Use case: describe it honestly. For example:

> Rise Not Fall (risenotfall.com) sends an educational newsletter about men's sexual health to people who sign up on our website. Every signup records the consent wording and time and is confirmed by double opt-in; unconfirmed addresses are deleted after 7 days. Each email has a footer unsubscribe link and RFC 8058 one-click List-Unsubscribe headers; unsubscribing deletes the address immediately. Bounces and complaints are delivered to our site through an SNS topic on our configuration set, and the address is deleted automatically; the account-level suppression list is enabled too. We expect a few hundred emails a week at first, sent at most 20 a minute.

AWS usually answers within a day.

### 10. Postal address

US law (CAN-SPAM) requires a valid postal address in every newsletter issue. A PO box or registered mailbox is fine. Send it in chat and it goes into `POSTAL_ADDRESS` in `src/newsletter/config.js`. Issues can't be set to `send` until it's there.

## Welcome chains

Each list has its own welcome chain of five emails, in `src/newsletter/sequences.js`:

| List | Joined from | Chain | Timing (days after confirming) |
| --- | --- | --- | --- |
| General | homepage, comparison pages, "Which service fits me?" | Straight answers: body or head, what you're buying, when to see a doctor, nerves | 0, 2, 5, 9, 14 |
| Confidence | "Beat the nerves" results; "Physical or mental?" results (person picks it) | The 7-day confidence reset: one small practice per email | 0, 1, 3, 5, 7 |
| Performance | "Performance profile" results | The performance playbook: foundation, lasting longer, timing, premium blends, the head side | 0, 2, 4, 7, 10 |
| Straight Talk 40+ | "Physical or mental?" results (person picks it) | What to ask your doctor: warning light, bringing it up, checklist, treatments, online vs in person | 0, 2, 5, 8, 12 |

The list is set by the page someone signs up on, or chosen by the person on the "Physical or mental?" results. It's never set from quiz answers, so no health information is stored.

How sending works:
- Confirming starts the chain. Email 1 goes on the next minute's run, then each email `afterDays` after the previous one.
- Each email goes `draft` → `test` → `send`, like issues, and `send` only works if its test reached `NEWSLETTER_TEST_TO` in an earlier deploy. Someone who reaches an email that isn't live yet waits, and gets it once it is.
- Unsubscribing deletes the row, which stops the chain. The footer says "Welcome email 2 of 5".
- Subject and preview lines must stay discreet (no medical words), because they show in phone notifications. The check enforces this.
- To change a live email, edit it in place: the change applies to everyone who hasn't had it yet. Adding a 6th email reaches only people still in the chain.

Needs `migrations/0004_welcome_chains.sql` run in the D1 console.

## Sending an issue

1. Write the issue in `src/newsletter/issues.js` (or ask in chat). Set `status: "test"` and a `sendAfter` time.
2. After the deploy, the test arrives at `NEWSLETTER_TEST_TO` within a minute or two, with a subject starting `[TEST]`.
3. If it looks right, change the status to `"send"` and deploy. The issue goes out at 20 a minute (about 1,200 an hour).
4. To stop a send halfway, set the status back to `"draft"` and deploy. Setting it to `"send"` again later carries on where it stopped.

Preview without sending: `node scripts/newsletter-check.mjs --preview <id>` writes `.newsletter-preview/<id>.html`.

### Numbers (D1 console)

```sql
-- Subscribers by list and status
SELECT segment, status, COUNT(*) AS n FROM subscribers GROUP BY segment, status;

-- Issue progress
SELECT * FROM newsletter_runs ORDER BY started_at DESC;
```

The Worker's logs (Observability) show a `newsletter` line for each run that did something. They never show email addresses.

## Costs

Amazon SES charges $0.10 per 1,000 emails. SNS notifications to HTTPS cost a few cents per 100,000. With a few thousand subscribers this is cents a month. Check current prices at https://aws.amazon.com/ses/pricing/.

## Not built yet

- The lead-magnet sequences (7-day confidence reset, archetype playbooks, "what to ask your doctor"). They need the welcome-series content written first, then a small scheduling addition.
- A dashboard for list growth (Phase 3, funnel dashboard).
