const express = require("express");
const router = express.Router();
const db = require("../db");

// ===============================
// REGISTER
// ===============================

router.post("/register", (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({
            message: "Please fill all fields"
        });
    }

    const sql = `
        INSERT INTO users (name, email, password)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [name, email, password],
        (err, result) => {

            if (err) {

                if (err.code === "ER_DUP_ENTRY") {
                    return res.status(400).json({
                        message: "Email already registered"
                    });
                }

                return res.status(500).json({
                    error: err.message
                });
            }

            res.status(201).json({
                message: "Registration successful",
                user_id: result.insertId
            });
        }
    );
});


// ===============================
// LOGIN
// ===============================

router.post("/login", (req, res) => {

    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({
            message: "Please enter email and password"
        });
    }

    const sql = `
        SELECT id, name, email, password
        FROM users
        WHERE email = ?
    `;

    db.query(sql, [email], (err, results) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (results.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const user = results[0];

        if (user.password !== password) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // IMPORTANT: Send user object
        res.json({
            message: "Login successful",

            user: {
                user_id: user.id,
                name: user.name,
                email: user.email
            }
        });

    });

});
// ===============================
// UPDATE PROFILE
// ===============================

router.put("/profile/:id", (req, res) => {
    const { id } = req.params;
    const { name } = req.body;

    if (!name || name.trim() === "") {
        return res.status(400).json({
            message: "Name is required"
        });
    }

    const sql = `
        UPDATE users
        SET name = ?
        WHERE id = ?
    `;

    db.query(sql, [name, id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "Profile updated successfully",
            user: {
                user_id: Number(id),
                name: name.trim()
            }
        });

    });
});
module.exports = router;
