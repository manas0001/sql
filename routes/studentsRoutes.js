const express = require('express');
const { addEntries, updateById, deleteUserById } = require('../controller/studentsController');
const router = express.Router();

router.post('/add', addEntries);
router.put('/update/:id', updateById);
router.delete('/delete/:id', deleteUserById);

module.exports = router;
