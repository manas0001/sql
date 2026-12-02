const express = require('express');
const { addUser, getAllUser } = require('../controller/users');
const router = express.Router();

router.post('/add', addUser);
router.get('/', getAllUser);

module.exports = router;
