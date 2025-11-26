js
const express = require('express');
const router = express.Router();
const pool = require('../db');


// Create booking
router.post('/', async (req, res) => {
try {
const { name, email, phone, tour_date, destination, people } = req.body;
const [result] = await pool.execute(
`INSERT INTO bookings (name, email, phone, tour_date, destination, people, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())`,
[name, email, phone, tour_date, destination, people]
);
res.json({ success: true, id: result.insertId });
} catch (err) {
console.error(err);
res.status(500).json({ success: false, error: 'Database error' });
}
});


// List bookings (admin/debug)
router.get('/', async (req, res) => {
try {
const [rows] = await pool.query('SELECT * FROM bookings ORDER BY created_at DESC');
res.json(rows);
} catch (err) {
console.error(err);
res.status(500).json({ error: 'Database error' });
}
});


module.exports = router;