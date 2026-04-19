const db = require('../services/mysql.service');

const getAll = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM patient');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const getById = async (req, res) => {
    try {
        const [rows] = await db.query(
            'SELECT * FROM patient WHERE id = ?',
            [req.params.id]
        );
        if (!rows[0]) return res.status(404).json({ error: 'Paciente no encontrado' });
        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const create = async (req, res) => {
    try {
        const { document, name, phone, email } = req.body;
        if (!document || !name) {
            return res.status(400).json({ error: 'Bad Request: document y name son obligatorios' });
        }
        const [result] = await db.query(
            'INSERT INTO patient (document, name, phone, email) VALUES (?, ?, ?, ?)',
            [document, name, phone || null, email || null]
        );
        res.status(201).json({ id: result.insertId, document, name, phone: phone || null, email: email || null });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

const remove = async (req, res) => {
    try {
        // Verificar que el paciente existe
        const [rows] = await db.query('SELECT id FROM patient WHERE id = ?', [req.params.id]);
        if (!rows[0]) return res.status(404).json({ error: 'Paciente no encontrado' });

        // 1. Obtener todas las citas del paciente
        const [appointments] = await db.query(
            'SELECT id FROM appointment WHERE patient_id = ?',
            [req.params.id]
        );

        // 2. Por cada cita, borrar sus vinculaciones en procedure_has_appointment
        for (const appointment of appointments) {
            await db.query(
                'DELETE FROM procedure_has_appointment WHERE appointment_id = ?',
                [appointment.id]
            );
        }

        // 3. Borrar las citas del paciente
        await db.query('DELETE FROM appointment WHERE patient_id = ?', [req.params.id]);

        // 4. Borrar el paciente
        await db.query('DELETE FROM patient WHERE id = ?', [req.params.id]);

        res.json({ message: `Paciente con id ${req.params.id} eliminado correctamente` });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

module.exports = { getAll, getById, create, remove };