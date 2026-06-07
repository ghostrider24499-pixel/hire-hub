const Application = require("../models/Application");
const Job = require("../models/Job");
const Notification = require("../models/Notification");

exports.applyJob = async (req, res) => {
    try {
        if (req.user.role !== "applicant") {
            return res.status(403).json({
                message: "Only applicants can apply for jobs"
            });
        }

        const { jobId } = req.body;

        const job = await Job.findById(jobId);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        const alreadyApplied = await Application.findOne({
            job: jobId,
            applicant: req.user._id
        });

        if (alreadyApplied) {
            return res.status(400).json({
                message: "You already applied for this job"
            });
        }

        const application = await Application.create({
            job: jobId,
            applicant: req.user._id
        });

        await Notification.create({
            user: job.postedBy,
            message: `${req.user.name} applied for ${job.title}`,
            type: "info"
        });

        res.status(201).json({
            success: true,
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.myApplications = async (req, res) => {
    try {
        const applications = await Application.find({
            applicant: req.user._id
        })
        .populate({
            path: "job",
            populate: {
                path: "postedBy",
                select: "companyName companyLogo companyWebsite industry companyDescription"
            }
        });

        res.status(200).json({
            success: true,
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getApplicantsForJob = async (req, res) => {
    try {
        const { jobId } = req.params;

        const applications = await Application.find({ job: jobId })
            .populate(
                "applicant",
                "name email role resume phone college skills"
            )
            .populate("job", "title company");

        res.status(200).json({
            success: true,
            applications
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.updateApplicationStatus = async (req, res) => {
    try {
        const { status } = req.body;

        const application = await Application.findById(req.params.id);

        if (!application) {
            return res.status(404).json({
                message: "Application not found"
            });
        }

        application.status = status;
        await application.save();

        await Notification.create({
            user: application.applicant,
            message: `Your application status was updated to ${status}`,
            type: status === "Selected" ? "success" : "danger"
        });

        res.status(200).json({
            success: true,
            application
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};