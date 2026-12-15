// Newsletter settings that are safe to keep in the repo (they appear in every email anyway).
// Secrets and account-specific values are Worker secrets, set in the Cloudflare dashboard:
//   AWS_ACCESS_KEY_ID, AWS_SECRET_ACCESS_KEY  keys of the IAM user "risenotfall-ses-sender"
//   AWS_ACCOUNT_ID                            12-digit AWS account number (checks bounce/complaint messages)
//   NEWSLETTER_TEST_TO                        the owner's address: every issue goes here first
// See docs/newsletter.md.

export const SITE = "https://risenotfall.com";

// The AWS project is a "Sign up for AWS (new)" account, which only runs regional services (SES, SNS)
// in its home region: US East (Ohio).
export const AWS_REGION = "us-east-2";
export const CONFIGURATION_SET = "risenotfall-newsletter"; // created by aws/newsletter-stack.yaml
export const EVENTS_TOPIC = "risenotfall-ses-events"; // SNS topic for bounces and complaints

export const FROM = "Rise Not Fall <contact@risenotfall.com>";
export const REPLY_TO = "contact@risenotfall.com";

// US law (CAN-SPAM) requires a valid postal address in every newsletter issue. Issues are not sent
// while this is empty (confirmation emails are transactional and don't need it).
// A PO box or registered mailbox is fine.
export const POSTAL_ADDRESS = "Scalogik LLC, 63 N. Burritt Ave, Room 100 East PMB1295, Buffalo, WY 82834, United States";

export const SEGMENTS = ["general", "performance", "confidence", "straight-talk"];

// Unconfirmed signups are deleted this many days after signing up.
export const PENDING_DAYS = 7;
// A repeat signup for an unconfirmed address re-sends the confirmation at most this often.
export const RESEND_HOURS = 24;
// Emails sent per cron run (every minute). Keeps each run well inside Worker limits.
export const BATCH = 20;
