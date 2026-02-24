const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  createSwap,
  acceptSwap,
  completeRoadmapStep,
  markSwapCompleted,
  requestExtension,
  reportSwap,
  rateSwap,
  getSentSwaps,
  getReceivedSwaps,
  getDashboardStats,
   getProfileStats,
   getMyReviews,
} = require("../controllers/swapController");


// ============================
// CREATE SWAP
// ============================
router.post("/", protect, createSwap);


// ============================
// GET ROUTES (KEEP STATIC FIRST)
// ============================
router.get("/sent", protect, getSentSwaps);
router.get("/received", protect, getReceivedSwaps);
router.get("/dashboard", protect, getDashboardStats);


// ============================
// ACTION ROUTES (WITH :id AFTER STATIC)
// ============================

// START SWAP (Accept → in_progress)
router.put("/:id/start", protect, acceptSwap);

// COMPLETE ROADMAP STEP
router.put("/:id/roadmap", protect, completeRoadmapStep);

// CONFIRM COMPLETION
router.put("/:id/complete", protect, markSwapCompleted);

// REQUEST EXTENSION
router.put("/:id/extend", protect, requestExtension);

// REPORT SWAP
router.put("/:id/report", protect, reportSwap);

// RATE SWAP
router.post("/:id/rate", protect, rateSwap);
router.get("/profile-stats", protect, getProfileStats);

router.get("/reviews", protect, getMyReviews);


module.exports = router;