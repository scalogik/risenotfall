-- Welcome chains (src/newsletter/sequences.js). Run after 0003_newsletter_sending.sql.

-- Which welcome email each subscriber gets next (0 = the first), and when it is due.
-- NULL seq_next_at means "not started" (unconfirmed) or "chain finished".
ALTER TABLE subscribers ADD COLUMN seq_step INTEGER NOT NULL DEFAULT 0;
ALTER TABLE subscribers ADD COLUMN seq_next_at TEXT;

-- People who already confirmed start their chain too.
UPDATE subscribers SET seq_next_at = strftime('%Y-%m-%dT%H:%M:%fZ', 'now') WHERE status = 'confirmed';
