const express = require("express");
const router = express.Router();
const db = require("../config/db");

// This handles: POST /orders/submit
router.post("/submit", (req, res) => {
    const { itemName, quantity } = req.body;
    
    const sql = "INSERT INTO orders (item_name, quantity, status) VALUES (?, ?, 'Pending')";
    db.query(sql, [itemName, quantity], (err, result) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json({ message: "Order placed successfully!", id: result.insertId });
    });
});

module.exports = router;