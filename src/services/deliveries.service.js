const { randomInt } = require('crypto');
const repo = require('../repositories/deliveries.repository');

const TEXT = ['sender_name', 'sender_phone', 'recipient_name', 'recipient_phone', 'pickup', 'dropoff'];

exports.list = () => repo.findAll();

exports.create = (input) => {
  const missing = TEXT.filter((f) => typeof input[f] !== 'string' || !input[f].trim());
  if (!['food', 'parcel'].includes(input.item_type)) missing.push('item_type');
  if (!['Prepaid', 'COD'].includes(input.payment_type)) missing.push('payment_type');
  const zone = Number.isInteger(input.zone_id) ? repo.findZone(input.zone_id) : undefined;
  if (!zone) missing.push('zone_id');
  if (missing.length) return { status: 400, body: { error: 'missing or invalid', fields: missing } };

  const delivery = Object.fromEntries(TEXT.map((f) => [f, input[f].trim()]));
  Object.assign(delivery, {
    item_type: input.item_type,
    payment_type: input.payment_type,
    zone_id: zone.id,
    fee: zone.fee,
    pin: String(randomInt(0, 10000)).padStart(4, '0'),
  });
  return { status: 201, body: repo.insert(delivery) };
};