console.log("userRoutes loaded ✅");

const express = require("express");
const router = express.Router();

const { protect } = require("../middleware/authMiddleware");
const {
  getProfile,
  getAllUsers,
  updateProfile,
  getUserById, // add this if using
} = require("../controllers/userController");

// ✅ SPECIFIC ROUTES FIRST
router.get("/profile", protect, getProfile);
router.put("/profile", protect, updateProfile);

// Optional: get single user
router.get("/:id", protect, getUserById);

// ✅ GENERIC ROUTE LAST
router.get("/", protect, getAllUsers);



module.exports = router;