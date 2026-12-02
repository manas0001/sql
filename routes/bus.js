const express = require('express');
const { addBus, busWithAvailableSeats } = require('../controller/bus');
const router = express.Router();

router.post('/add', addBus);
router.get('/available/:seats', busWithAvailableSeats);

module.exports = router;
