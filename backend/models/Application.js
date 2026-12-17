
const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
    {
        user_id: {
            type: String,
            required: true,
            index: true
        },
        company_name: {
            type: String,
            default: ""
        },
        job_title: {
            type: String,
            default: ""
        },
        application_type: {
            type: String,
            default: "Job"
        },
        application_date: {
            type: String,
            default: null
        },
        interview_date: {
            type: String,
            default: null
        },
        status: {
            type: String,
            default: "Applied"
        },
        job_link: {
            type: String,
            default: null
        },
        notes: {
            type: String,
            default: null
        }
    },
    {
        timestamps: {
            createdAt: "created_at",
            updatedAt: "updated_at"
        }
    }
);

module.exports = mongoose.model("Application", applicationSchema);
