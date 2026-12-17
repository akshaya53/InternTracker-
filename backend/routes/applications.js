const express = require("express");
const router = express.Router();
const db = require("../db");

// ===============================
// GET USER'S APPLICATIONS
// ===============================
router.get("/", (req, res) => {
    const { user_id } = req.query;

    if (!user_id) {
        return res.status(400).json({
            message: "user_id is required"
        });
    }

    const sql = `
        SELECT * FROM applications
        WHERE user_id = ?
        ORDER BY id DESC
    `;

    db.query(sql, [user_id], (err, results) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.json(results);
    });
});


// ===============================
// ADD APPLICATION
// ===============================
router.post("/", (req, res) => {

    const {
        user_id,
        company_name,
        job_title,
        application_type,
        application_date,
        interview_date,
        status,
        job_link,
        notes
    } = req.body;

    if (!user_id) {
        return res.status(400).json({
            message: "user_id is required"
        });
    }

    const sql = `
        INSERT INTO applications
        (
            user_id,
            company_name,
            job_title,
            application_type,
            application_date,
            interview_date,
            status,
            job_link,
            notes
        )
        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `;

   const values = [
    user_id,
    company_name,
    job_title,
    application_type,
    application_date || null,
    interview_date || null,
    status || "Applied",
    job_link || null,
    notes || null
];

    db.query(sql, values, (err, result) => {
        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        res.status(201).json({
            message: "Application added successfully",
            id: result.insertId
        });
    });
});


// ===============================
// DELETE APPLICATION
// ===============================
router.delete("/:id", (req, res) => {

    const { id } = req.params;
    const { user_id } = req.query;

    if (!user_id) {
        return res.status(400).json({
            message: "user_id is required"
        });
    }

    const sql = `
        DELETE FROM applications
        WHERE id = ? AND user_id = ?
    `;

    db.query(sql, [id, user_id], (err, result) => {

        if (err) {
            return res.status(500).json({
                error: err.message
            });
        }

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Application not found or does not belong to this user"
            });
        }

        res.json({
            message: "Application deleted successfully"
        });
    });
});


// ===============================
// UPDATE APPLICATION
// ===============================
// ===============================
// UPDATE APPLICATION
// ===============================
router.put("/:id", (req, res) => {
    const { id } = req.params;

    const {
        user_id,
        company_name,
        job_title,
        application_type,
        application_date,
        interview_date,
        status,
        job_link,
        notes
    } = req.body;

    console.log("UPDATE REQUEST:");
    console.log("ID:", id);
    console.log("BODY:", req.body);

    if (!user_id) {
        return res.status(400).json({
            message: "user_id is required"
        });
    }

    const sql = `
        UPDATE applications
        SET
            company_name = ?,
            job_title = ?,
            application_type = ?,
            application_date = ?,
            interview_date = ?,
            status = ?,
            job_link = ?,
            notes = ?
        WHERE id = ? AND user_id = ?
    `;

    const values = [
        company_name || null,
        job_title || null,
        application_type || "Job",
        application_date || null,
        interview_date || null,
        status || "Applied",
        job_link || null,
        notes || null,
        id,
        user_id
    ];

    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("UPDATE ERROR:", err);

            return res.status(500).json({
                error: err.message
            });
        }

        console.log("UPDATE RESULT:", result);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "Application not found or does not belong to this user"
            });
        }

        res.json({
            message: "Application updated successfully"
        });
    });
});

module.exports = router;