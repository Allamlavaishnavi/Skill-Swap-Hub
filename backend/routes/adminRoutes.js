const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

const {
  getDashboardStats,
  getReportedSwaps,
  resolveReport,
  cancelSwapByAdmin,
} = require("../controllers/adminController");

router.use(protect, adminOnly);

router.get("/dashboard", getDashboardStats);
router.get("/reported-swaps", getReportedSwaps);
router.put("/resolve/:id", resolveReport);
router.put("/cancel/:id", cancelSwapByAdmin);

module.exports = router;