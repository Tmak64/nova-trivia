-- Nova schema. Written to work on both SQLite and Postgres:
-- no serial/autoincrement, no vendor-specific types.

CREATE TABLE IF NOT EXISTS players (
  device_id    TEXT PRIMARY KEY,
  nick         TEXT NOT NULL DEFAULT '',
  xp           INTEGER NOT NULL DEFAULT 0,
  best         INTEGER NOT NULL DEFAULT 0,
  points       INTEGER NOT NULL DEFAULT 0,
  games        INTEGER NOT NULL DEFAULT 0,
  today_date   TEXT NOT NULL DEFAULT '',
  today_score  INTEGER NOT NULL DEFAULT 0,
  rarest_name  TEXT NOT NULL DEFAULT '',
  rarest_pct   REAL NOT NULL DEFAULT 100,
  created_at   TEXT NOT NULL,
  updated_at   TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS runs (
  id         TEXT PRIMARY KEY,
  device_id  TEXT NOT NULL,
  mode       TEXT NOT NULL,
  pack       TEXT NOT NULL DEFAULT 'all',
  day        TEXT NOT NULL,
  score      INTEGER NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS runs_day_score ON runs (day, score);
CREATE INDEX IF NOT EXISTS runs_device ON runs (device_id);

CREATE TABLE IF NOT EXISTS answer_stats (
  qid    TEXT NOT NULL,
  answer TEXT NOT NULL,
  n      INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (qid, answer)
);

CREATE TABLE IF NOT EXISTS groups (
  code          TEXT PRIMARY KEY,
  name          TEXT NOT NULL,
  owner_device  TEXT NOT NULL,
  created_at    TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS group_members (
  code      TEXT NOT NULL,
  device_id TEXT NOT NULL,
  joined_at TEXT NOT NULL,
  PRIMARY KEY (code, device_id)
);
