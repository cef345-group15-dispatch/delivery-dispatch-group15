const repo = require('../repositories/zones.repository');

exports.list = () => repo.findAll();

exports.create = ({ name, fee }) => {
  if (typeof name !== 'string' || !name.trim() || !Number.isInteger(fee) || fee < 0) {
    return { status: 400, body: { error: 'name and a whole-number fee (XAF) are required' } };
  }
  if (repo.findByName(name.trim())) {
    return { status: 409, body: { error: 'zone already exists' } };
  }
  return { status: 201, body: repo.insert(name.trim(), fee) };
};