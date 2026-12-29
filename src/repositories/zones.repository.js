const db = require('../db');

exports.findAll = () => db.prepare('SELECT * FROM zones ORDER BY name').all();

exports.findByName = (name) =>
  db.prepare('SELECT * FROM zones WHERE name = ?').get(name);

exports.insert = (name, fee) => {
  const result = db.prepare('INSERT INTO zones (name, fee) VALUES (?, ?)').run(name, fee);
  return { id: Number(result.lastInsertRowid), name, fee };
};