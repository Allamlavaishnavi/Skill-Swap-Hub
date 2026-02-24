const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const { getReviewsForUser } = require("../controllers/reviewController");

router.get("/", protect, getReviewsForUser);

module.exports = router;