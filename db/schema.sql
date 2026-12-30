PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS zones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE,
  base_fee_xaf INTEGER NOT NULL CHECK (base_fee_xaf >= 0),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);
