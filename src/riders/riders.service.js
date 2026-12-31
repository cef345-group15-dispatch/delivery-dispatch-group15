const { AppError } = require('../errors');
const repo = require('./riders.repository');

const VALID_STATUSES = ['Available', 'On Delivery', 'Off Duty'];

function addRider(payload = {}) {
  const name = typeof payload.name === 'string' ? payload.name.trim() : '';
  const phone = typeof payload.phone === 'string' ? payload.phone.trim() : '';
  const zone = typeof payload.zone === 'string' ? payload.zone.trim() : '';
  const status = payload.status ? String(payload.status).trim() : 'Available';

  if (!name || !phone || !zone) {
    throw new AppError('name, phone, and zone are required', 400, 'VALIDATION_ERROR');
  }

  if (!VALID_STATUSES.includes(status)) {
    throw new AppError(
      'status must be Available, On Delivery, or Off Duty',
      400,
      'VALIDATION_ERROR'
    );
  }

  return repo.createRider({ name, phone, zone, status });
}

function getRiders() {
  return repo.listRiders();
}

function assignDelivery(deliveryId, riderId) {
  const parsedDeliveryId = Number(deliveryId);
  const parsedRiderId = Number(riderId);

  if (!Number.isInteger(parsedDeliveryId) || parsedDeliveryId <= 0) {
    throw new AppError('Invalid delivery id', 400, 'VALIDATION_ERROR');
  }

  if (!Number.isInteger(parsedRiderId) || parsedRiderId <= 0) {
    throw new AppError('rider_id is required and must be a positive integer', 400, 'VALIDATION_ERROR');
  }

  const delivery = repo.findDeliveryById(parsedDeliveryId);
  if (!delivery) {
    throw new AppError('Delivery not found', 404, 'NOT_FOUND');
  }

  const rider = repo.findRiderById(parsedRiderId);
  if (!rider) {
    throw new AppError('Rider not found', 404, 'NOT_FOUND');
  }

  if (rider.status === 'Off Duty') {
    throw new AppError('Cannot assign a delivery to an Off Duty rider', 409, 'RIDER_OFF_DUTY');
  }

  return repo.assignDeliveryToRider({
    deliveryId: parsedDeliveryId,
    riderId: parsedRiderId
  });
}

module.exports = {
  addRider,
  getRiders,
  assignDelivery
};
