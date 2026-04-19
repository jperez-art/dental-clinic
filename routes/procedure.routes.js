const express = require("express");
const router = express.Router();
const procedureDao = require("../dao/procedure.dao");

router.get('/', procedureDao.getAll);
router.get('/:id', procedureDao.getById);
router.post('/', procedureDao.create);
router.delete('/:id', procedureDao.remove);
router.post('/appointment', procedureDao.addToAppointment);
router.get('/appointment/:appointment_id', procedureDao.getByAppointment);

module.exports = router;