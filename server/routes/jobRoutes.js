const express = require("express");

const {
    createJob,
    getJobs,
    myJobs,
    deleteJob
} = require("../controllers/jobController");

const {
    protect,
    recruiterOnly
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, recruiterOnly, createJob);
router.get("/", getJobs);
router.get("/my", protect, recruiterOnly, myJobs);
router.delete("/:id", protect, recruiterOnly, deleteJob);

module.exports = router;