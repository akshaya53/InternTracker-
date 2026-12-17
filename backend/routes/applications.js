const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Application = require("../models/Application");

// Convert MongoDB documents to frontend-friendly objects
const formatApplication = (application) => {
    const data = application.toObject();

    return {
        ...data,
        id: data._id.toString()
    };
};

// ===============================
// GET USER'S APPLICATIONS
// ===============================
router.get("/", async (req, res) => {
    try {
        const { user_id } = req.query;

        if (!user_id) {
            return res.status(400).json({
                message: "user_id is required"
            });
        }

        const applications = await Application.find({ user_id })
            .sort({ _id: -1 });

        res.json(applications.map(formatApplication));

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


// ===============================
// ADD APPLICATION
// ===============================
router.post("/", async (req, res) => {
    try {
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

        const application = await Application.create({
            user_id,
            company_name,
            job_title,
            application_type: application_type || "Job",
            application_date: application_date || null,
            interview_date: interview_date || null,
            status: status || "Applied",
            job_link: job_link || null,
            notes: notes || null
        });

        res.status(201).json({
            message: "Application added successfully",
            id: application._id.toString()
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


// ===============================
// DELETE APPLICATION
// ===============================
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { user_id } = req.query;

        if (!user_id) {
            return res.status(400).json({
                message: "user_id is required"
            });
        }

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const application = await Application.findOneAndDelete({
            _id: id,
            user_id
        });

        if (!application) {
            return res.status(404).json({
                message: "Application not found or does not belong to this user"
            });
        }

        res.json({
            message: "Application deleted successfully"
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});


// ===============================
// UPDATE APPLICATION
// ===============================
router.put("/:id", async (req, res) => {
    try {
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

        if (!user_id) {
            return res.status(400).json({
                message: "user_id is required"
            });
        }

        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                message: "Invalid application ID"
            });
        }

        const updatedApplication = await Application.findOneAndUpdate(
            { _id: id, user_id },
            {
                $set: {
                    company_name: company_name || "",
                    job_title: job_title || "",
                    application_type: application_type || "Job",
                    application_date: application_date || null,
                    interview_date: interview_date || null,
                    status: status || "Applied",
                    job_link: job_link || null,
                    notes: notes || null
                }
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!updatedApplication) {
            return res.status(404).json({
                message: "Application not found or does not belong to this user"
            });
        }

        res.json({
            message: "Application updated successfully"
        });

    } catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});

module.exports = router;
