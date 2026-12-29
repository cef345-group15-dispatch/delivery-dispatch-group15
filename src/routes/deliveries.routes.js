const router = require('express').Router();
const controller = require('../controllers/deliveries.controller');

router.get('/', controller.list);
router.post('/', controller.create);

module.exports = router;