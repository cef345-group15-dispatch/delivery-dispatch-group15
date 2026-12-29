const path = require('path');
const { DatabaseSync } = require('node:sqlite');

const db = new DatabaseSync(path.join(__dirname, '..', 'data.db'));

db.exec(`CREATE TABLE IF NOT EXISTS zones (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL UNIQUE COLLATE NOCASE,
  fee INTEGER NOT NULL CHECK (fee >= 0)
)`);
db.exec(`CREATE TABLE IF NOT EXISTS deliveries (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  tracking_code TEXT UNIQUE,
  sender_name TEXT NOT NULL, sender_phone TEXT NOT NULL,
  recipient_name TEXT NOT NULL, recipient_phone TEXT NOT NULL,
  pickup TEXT NOT NULL, dropoff TEXT NOT NULL,
  item_type TEXT NOT NULL, payment_type TEXT NOT NULL,
  zone_id INTEGER NOT NULL REFERENCES zones(id),
  fee INTEGER NOT NULL, pin TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'Pending'
)`);
module.exports = db;