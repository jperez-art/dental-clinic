const express = require("express");
const router = express.Router();
const appointmentDao = require("../dao/appointment.dao.js");

router.get('/', appointmentDao.getAll);
router.get('/:id', appointmentDao.getById);
router.post('/', appointmentDao.create);
router.delete('/:id', appointmentDao.remove);

module.exports = router;