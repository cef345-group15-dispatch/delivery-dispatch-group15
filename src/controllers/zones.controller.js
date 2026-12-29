const service = require('../services/zones.service');

exports.list = (req, res) => res.json(service.list());

exports.create = (req, res) => {
  const { status, body } = service.create(req.body || {});
  res.status(status).json(body);
};