const db = require('../db');

exports.findAll = () => db.prepare(`SELECT id, tracking_code, sender_name, sender_phone,
  recipient_name, recipient_phone, pickup, dropoff, item_type, payment_type,
  zone_id, fee, status FROM deliveries ORDER BY id DESC`).all();

exports.findZone = (id) => db.prepare('SELECT * FROM zones WHERE id = ?').get(id);

exports.insert = (d) => {
  const cols = Object.keys(d);
  const result = db.prepare(`INSERT INTO deliveries (${cols.join(',')})
    VALUES (${cols.map(() => '?').join(',')})`).run(...Object.values(d));
  const id = Number(result.lastInsertRowid);
  const tracking_code = `DSP-${new Date().getFullYear()}-${String(id).padStart(4, '0')}`;
  db.prepare('UPDATE deliveries SET tracking_code = ? WHERE id = ?').run(tracking_code, id);
  return { id, tracking_code, ...d, status: 'Pending' };
};