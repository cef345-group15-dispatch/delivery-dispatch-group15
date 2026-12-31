const express = require('express');
const controller = require('./riders.controller');

const router = express.Router({ mergeParams: true });

router.post('/riders', controller.createRiderHandler);
router.get('/riders', controller.listRidersHandler);
router.post('/deliveries/:id/assign', controller.assignDeliveryHandler);

module.exports = router;
