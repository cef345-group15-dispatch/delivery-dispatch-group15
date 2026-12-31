const db = require('../db');

function createRider({ name, phone, zone, status = 'Available' }) {
  const stmt = db.prepare(`
    INSERT INTO riders (name, phone, zone, status)
    VALUES (@name, @phone, @zone, @status)
  `);
  const result = stmt.run({ name, phone, zone, status });
  return findRiderById(result.lastInsertRowid);
}

function listRiders() {
  return db.prepare(`
    SELECT id, name, phone, zone, status, created_at
    FROM riders
    ORDER BY id DESC
  `).all();
}

function findRiderById(id) {
  return db.prepare(`
    SELECT id, name, phone, zone, status, created_at
    FROM riders
    WHERE id = ?
  `).get(id);
}

function findDeliveryById(id) {
  return db.prepare(`
    SELECT id, zone_id, rider_id, status, assigned_at, created_at
    FROM deliveries
    WHERE id = ?
  `).get(id);
}

const assignDeliveryToRider = db.transaction(({ deliveryId, riderId }) => {
  db.prepare(`
    UPDATE deliveries
    SET rider_id = @riderId,
        status = 'Assigned',
        assigned_at = datetime('now')
    WHERE id = @deliveryId
  `).run({ deliveryId, riderId });

  db.prepare(`
    UPDATE riders
    SET status = 'On Delivery'
    WHERE id = @riderId
      AND status = 'Available'
  `).run({ riderId });

  return {
    delivery: findDeliveryById(deliveryId),
    rider: findRiderById(riderId)
  };
});

module.exports = {
  createRider,
  listRiders,
  findRiderById,
  findDeliveryById,
  assignDeliveryToRider
};
