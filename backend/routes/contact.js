js
const express = require('express');
const router = express.Router();
const pool = require('../db');


router.post('/', async (req, res) => {
try {
const { name, email, message } = req.body;
await pool.execute(
`INSERT INTO contacts (name, email, message, created_at) VALUES (?, ?, ?, NOW())`,
[name, email, message]
);
res.json({ success: true });
} catch (err) {
console.error(err);
res.status(500).json({ success: false, error: 'Database error' });
}
});


module.exports = router;