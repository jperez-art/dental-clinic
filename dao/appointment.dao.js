const db = require('../services/mysql.service');

const getAll = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT a.id, a.date, a.time, a.status, a.patient_id,
                   p.name AS patient_name
            FROM appointment a
            JOIN patient p ON a.patient_id = p.id
        `);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getById = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT a.id, a.date, a.time, a.status, a.patient_id,
                   p.name AS patient_name
            FROM appointment a
            JOIN patient p ON a.patient_id = p.id
            WHERE a.id = ?
        `, [req.params.id]);
        if (!rows[0]) return res.status(404).json({ error: 'Cita no encontrada' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => {
    try {
        const { date, time, status, patient_id } = req.body;
        if (!date || !time || !status || !patient_id) {
            return res.status(400).json({ error: 'Bad Request: todos los campos son obligatorios' });
        }

        const [patients] = await db.query('SELECT id FROM patient WHERE id = ?', [patient_id]);
        if (patients.length === 0) {
            return res.status(400).json({ error: `Bad Request: no existe un paciente con id ${patient_id}` });
        }

        const [result] = await db.query(
            'INSERT INTO appointment (date, time, status, patient_id) VALUES (?, ?, ?, ?)',
            [date, time, status, patient_id]
        );
        res.status(201).json({ id: result.insertId, date, time, status, patient_id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id FROM appointment WHERE id = ?', [req.params.id]);
        if (!rows[0]) return res.status(404).json({ error: 'Cita no encontrada' });

        await db.query('DELETE FROM procedure_has_appointment WHERE appointment_id = ?', [req.params.id]);
        await db.query('DELETE FROM appointment WHERE id = ?', [req.params.id]);
        res.json({ message: `Cita con id ${req.params.id} eliminada correctamente` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getAll, getById, create, remove };