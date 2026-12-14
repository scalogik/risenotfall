-- Newsletter sending through Amazon SES (src/newsletter/). Run after 0002_subscribers.sql.

-- When the confirmation email last went out. Unconfirmed rows are deleted 7 days after it.
ALTER TABLE subscribers ADD COLUMN confirm_sent_at TEXT;

-- Progress of each issue send. Stores subscriber row numbers only (a cursor), never addresses,
-- so nothing here says who received what.
CREATE TABLE IF NOT EXISTS newsletter_runs (
  issue       TEXT    NOT NULL,             -- id from src/newsletter/issues.js
  mode        TEXT    NOT NULL,             -- test or send
  last_id     INTEGER NOT NULL DEFAULT 0,   -- highest subscribers.id handled so far
  sent        INTEGER NOT NULL DEFAULT 0,
  failed      INTEGER NOT NULL DEFAULT 0,
  started_at  TEXT    NOT NULL,
  finished_at TEXT,
  PRIMARY KEY (issue, mode)
);
