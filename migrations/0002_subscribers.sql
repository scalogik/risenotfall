-- Newsletter subscribers. Stored only with explicit consent (checkbox), recorded with its exact wording and time.
-- No IP addresses, user agents or names. Unsubscribing deletes the row.
CREATE TABLE IF NOT EXISTS subscribers (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  email        TEXT    NOT NULL UNIQUE,      -- lower-cased
  segment      TEXT    NOT NULL,             -- general, performance, confidence, straight-talk
  source       TEXT    NOT NULL,             -- page path where they signed up
  status       TEXT    NOT NULL DEFAULT 'pending', -- pending until they click the confirmation email
  consent_text TEXT    NOT NULL,             -- the exact checkbox wording they agreed to
  consent_at   TEXT    NOT NULL,             -- ISO time of signup
  token        TEXT    NOT NULL UNIQUE,      -- random; used in confirm and unsubscribe links
  confirmed_at TEXT
);
