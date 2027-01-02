PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS zones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  fee INTEGER NOT NULL CHECK (fee >= 0),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS riders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  phone TEXT NOT NULL UNIQUE,
  zone TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Available' CHECK (status IN ('Available','On Delivery','Off Duty')),
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS deliveries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tracking_code TEXT UNIQUE,
  sender_name TEXT NOT NULL, sender_phone TEXT NOT NULL,
  recipient_name TEXT NOT NULL, recipient_phone TEXT NOT NULL,
  pickup TEXT NOT NULL, dropoff TEXT NOT NULL,
  item_type TEXT NOT NULL, payment_type TEXT NOT NULL,
  zone_id INTEGER NOT NULL REFERENCES zones(id) ON DELETE RESTRICT,
  rider_id INTEGER REFERENCES riders(id) ON DELETE SET NULL,
  fee INTEGER NOT NULL, pin TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending' CHECK (status IN ('Pending','Assigned','Picked Up','In Transit','Delivered','Failed','Returned')),
  assigned_at TEXT, delivered_at TEXT, failure_reason TEXT,
  remitted INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL DEFAULT (datetime('now'))
);