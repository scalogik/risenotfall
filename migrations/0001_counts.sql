-- Anonymous, aggregated counters. No IP addresses, user agents or identifiers.
-- One row per combination per UTC day; the Worker adds 1 on each event.

-- Clicks on /go/<provider> affiliate links.
CREATE TABLE IF NOT EXISTS click_counts (
  day       TEXT    NOT NULL,              -- YYYY-MM-DD (UTC)
  provider  TEXT    NOT NULL,              -- bluechew, hims, ...
  channel   TEXT    NOT NULL,              -- tt, ig, fb, rd, qa, yt or none
  quiz      TEXT    NOT NULL,              -- physical-or-mental, find-your-match, compare, ... or none
  result    TEXT    NOT NULL,              -- result slug or product id, or none
  placement TEXT    NOT NULL,              -- result-1, match-2, table, card, ... or none
  clicks    INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, provider, channel, quiz, result, placement)
);

-- Quiz funnel: quiz_start, quiz_complete, result_view.
CREATE TABLE IF NOT EXISTS funnel_counts (
  day     TEXT    NOT NULL,
  event   TEXT    NOT NULL,
  quiz    TEXT    NOT NULL,
  result  TEXT    NOT NULL,
  channel TEXT    NOT NULL,
  n       INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (day, event, quiz, result, channel)
);
