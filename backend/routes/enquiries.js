const express = require('express');
const router = express.Router();
const db = require('../db');

// ===============================
// POST /api/enquiries
// Save enquiry to database
// ===============================
router.post('/', (req, res) => {
    const { product_id, name, email, phone, message } = req.body;

    // Validation
    if (!product_id || !name || !email || !message) {
        return res.status(400).json({
            error: "product_id, name, email, and message are required"
        });
    }

    const query = `
        INSERT INTO enquiries (product_id, name, email, phone, message)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.run(query, [product_id, name, email, phone || null, message], function (err) {
        if (err) {
            console.error("DB Insert Error:", err);
            return res.status(500).json({ error: "Database error" });
        }

        return res.status(201).json({
            success: true,
            enquiry_id: this.lastID
        });
    });
});


// ===============================
// GET /api/enquiries
// List all enquiries (admin)
// ===============================
router.get('/', (req, res) => {

    const query = `
        SELECT enquiries.*, products.name AS product_name
        FROM enquiries
        LEFT JOIN products ON enquiries.product_id = products.id
        ORDER BY enquiries.created_at DESC
    `;

    db.all(query, [], (err, rows) => {
        if (err) {
            console.error("DB Fetch Error:", err);
            return res.status(500).json({ error: "Database error" });
        }

        res.json(rows);
    });
});


module.exports = router;

