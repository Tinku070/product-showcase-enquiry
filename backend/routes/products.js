const express = require('express');
const router = express.Router();
const db = require('../db');

// ===============================
// GET /api/products
// Supports:
//   - search
//   - category filter
//   - pagination
// ===============================

router.get('/', (req, res) => {
    const { search = "", category = "", page = 1, limit = 6 } = req.query;

    const offset = (page - 1) * limit;

    let baseQuery = "SELECT * FROM products WHERE 1=1";
    let params = [];

    if (search) {
        baseQuery += " AND name LIKE ?";
        params.push(`%${search}%`);
    }

    if (category) {
        baseQuery += " AND category = ?";
        params.push(category);
    }

    const countQuery = `SELECT COUNT(*) as total FROM (${baseQuery})`;

    // Fetch total products for pagination
    db.get(countQuery, params, (err, countResult) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database error (count)" });
        }

        const total = countResult.total;

        // Add pagination
        baseQuery += " LIMIT ? OFFSET ?";
        let finalParams = [...params, Number(limit), Number(offset)];

        db.all(baseQuery, finalParams, (err, rows) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ error: "Database error (fetch)" });
            }

            res.json({
                products: rows,
                total,
                page: Number(page),
                totalPages: Math.ceil(total / limit)
            });
        });
    });
});


// ===============================
// GET /api/products/:id
// Get a single product
// ===============================

router.get('/:id', (req, res) => {
    const { id } = req.params;

    db.get("SELECT * FROM products WHERE id = ?", [id], (err, row) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Database error" });
        }

        if (!row) {
            return res.status(404).json({ error: "Product not found" });
        }

        res.json(row);
    });
});

module.exports = router;

