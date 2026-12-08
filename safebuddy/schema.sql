CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  display_name TEXT NOT NULL,
  password_hash TEXT NOT NULL,
  role TEXT NOT NULL CHECK (role IN ('pwid','supporter','admin')),
  support_level TEXT NOT NULL DEFAULT 'standard' CHECK (support_level IN ('simple','standard')),
  sharing TEXT NOT NULL DEFAULT 'on' CHECK (sharing IN ('on','paused','off'))
);
-- One row per consent given by a PWID to one supporter.
CREATE TABLE IF NOT EXISTS supporter_links (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pwid_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  supporter_id INTEGER REFERENCES users(id) ON DELETE CASCADE,
  label TEXT NOT NULL,
  relation TEXT NOT NULL,
  invite_code TEXT UNIQUE,
  invite_expires TEXT,
  paused INTEGER NOT NULL DEFAULT 0,
  can_call INTEGER NOT NULL DEFAULT 0,
  can_message INTEGER NOT NULL DEFAULT 0,
  can_link INTEGER NOT NULL DEFAULT 0,
  UNIQUE (pwid_id, supporter_id)
);
-- Masked summaries only. Never a full number, message or link.
CREATE TABLE IF NOT EXISTS checks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pwid_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  kind TEXT NOT NULL CHECK (kind IN ('number','message','link')),
  masked TEXT NOT NULL,
  risk TEXT NOT NULL CHECK (risk IN ('green','amber','red')),
  note TEXT NOT NULL DEFAULT '',
  created TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS alerts (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pwid_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  category TEXT NOT NULL CHECK (category IN ('call','message','link')),
  request TEXT NOT NULL CHECK (request IN ('call_me','check_with_me')),
  status TEXT NOT NULL DEFAULT 'sent' CHECK (status IN ('sent','helping','resolved','cancelled')),
  created TEXT NOT NULL DEFAULT (datetime('now'))
);
CREATE TABLE IF NOT EXISTS alert_recipients (
  alert_id INTEGER NOT NULL REFERENCES alerts(id) ON DELETE CASCADE,
  link_id INTEGER NOT NULL REFERENCES supporter_links(id) ON DELETE CASCADE,
  seen INTEGER NOT NULL DEFAULT 0,
  PRIMARY KEY (alert_id, link_id)
);
CREATE TABLE IF NOT EXISTS lessons (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  author_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  scenario TEXT NOT NULL,
  answer TEXT NOT NULL CHECK (answer IN ('scam','safe')),
  why TEXT NOT NULL
);
