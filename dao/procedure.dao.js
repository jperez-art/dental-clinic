const db = require('../services/mysql.service');

const getAll = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM dental_procedure');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getById = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM dental_procedure WHERE id = ?',
            [req.params.id]
        );
        if (!rows[0]) return res.status(404).json({ error: 'Procedimiento no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => {
    try {
        const { name, description } = req.body;
        if (!name) {
            return res.status(400).json({ error: 'Bad Request: name es obligatorio' });
        }
        const [result] = await db.query(
            'INSERT INTO dental_procedure (name, description) VALUES (?, ?)',
            [name, description || null]
        );
        res.status(201).json({ id: result.insertId, name, description: description || null });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT id FROM dental_procedure WHERE id = ?', [req.params.id]);
        if (!rows[0]) return res.status(404).json({ error: 'Procedimiento no encontrado' });

        await db.query('DELETE FROM procedure_has_appointment WHERE procedure_id = ?', [req.params.id]);
        await db.query('DELETE FROM dental_procedure WHERE id = ?', [req.params.id]);
        res.json({ message: `Procedimiento con id ${req.params.id} eliminado correctamente` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const addToAppointment = async (req, res) => {
    try {
        const { procedure_id, appointment_id, notes } = req.body;
        if (!procedure_id || !appointment_id) {
            return res.status(400).json({ error: 'Bad Request: procedure_id y appointment_id son obligatorios' });
        }
        await db.query(
            'INSERT INTO procedure_has_appointment (procedure_id, appointment_id, notes) VALUES (?, ?, ?)',
            [procedure_id, appointment_id, notes || null]
        );
        res.status(201).json({ procedure_id, appointment_id, notes: notes || null });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getByAppointment = async (req, res) => {
    try {
        const [rows] = await db.query(`
            SELECT p.id, p.name, p.description, pha.notes
            FROM procedure_has_appointment pha
            JOIN dental_procedure p ON pha.procedure_id = p.id
            WHERE pha.appointment_id = ?
        `, [req.params.appointment_id]);
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getAll, getById, create, remove, addToAppointment, getByAppointment };