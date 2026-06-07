const express = require("express");

const {
    applyJob,
    myApplications,
    getApplicantsForJob,
    updateApplicationStatus
} = require("../controllers/applicationController");

const {
    protect,
    recruiterOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/apply", protect, applyJob);
router.get("/my", protect, myApplications);

router.get(
    "/job/:jobId",
    protect,
    recruiterOnly,
    getApplicantsForJob
);

router.put(
    "/status/:id",
    protect,
    recruiterOnly,
    updateApplicationStatus
);

module.exports = router;