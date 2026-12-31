const service = require('./riders.service');

function createRiderHandler(req, res, next) {
  try {
    const rider = service.addRider(req.body);
    return res.status(201).json({ data: rider });
  } catch (err) {
    return next(err);
  }
}

function listRidersHandler(req, res, next) {
  try {
    const riders = service.getRiders();
    return res.status(200).json({ data: riders });
  } catch (err) {
    return next(err);
  }
}

function assignDeliveryHandler(req, res, next) {
  try {
    const riderId = req.body ? req.body.rider_id : undefined;
    const assignment = service.assignDelivery(req.params.id, riderId);
    return res.status(200).json({ data: assignment });
  } catch (err) {
    return next(err);
  }
}

module.exports = {
  createRiderHandler,
  listRidersHandler,
  assignDeliveryHandler
};
