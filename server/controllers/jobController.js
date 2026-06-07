const Job = require("../models/Job");

exports.createJob = async (req, res) => {
    try {
        const {
            title,
            company,
            location,
            salary,
            description,
            skills
        } = req.body;

        const job = await Job.create({
            title,
            company,
            location,
            salary,
            description,
            skills,
            postedBy: req.user._id
        });

        res.status(201).json({
            success: true,
            job
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.getJobs = async (req, res) => {
    try {
        const jobs = await Job.find()
            .populate(
                "postedBy",
                "name email role companyName companyLogo companyWebsite industry companyDescription"
            )
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            jobs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.myJobs = async (req, res) => {
    try {
        const jobs = await Job.find({ postedBy: req.user._id })
            .populate(
                "postedBy",
                "name email role companyName companyLogo companyWebsite industry companyDescription"
            )
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            jobs
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

exports.deleteJob = async (req, res) => {
    try {
        const job = await Job.findById(req.params.id);

        if (!job) {
            return res.status(404).json({
                message: "Job not found"
            });
        }

        if (job.postedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "Not allowed to delete this job"
            });
        }

        await job.deleteOne();

        res.status(200).json({
            success: true,
            message: "Job deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};