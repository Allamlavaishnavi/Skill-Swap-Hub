const User = require("../models/User");

// ✅ Get logged-in user's profile
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Get Profile Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get all public users (exclude logged-in user + exclude admins)
const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({
      _id: { $ne: req.user._id }, // exclude current user
      role: "user", // ✅ only normal users
    }).select("-password");

    res.status(200).json(users);
  } catch (error) {
    console.error("Get All Users Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Get single user by ID (only if not admin)
const getUserById = async (req, res) => {
  try {
    const user = await User.findOne({
      _id: req.params.id,
      role: "user", // ✅ prevent fetching admin profile publicly
    }).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Get User By ID Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ✅ Update logged-in user's profile (SAFE + COMPLETE)
const updateProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // Basic fields
    if (req.body.name !== undefined) user.name = req.body.name;
    if (req.body.email !== undefined) user.email = req.body.email;
    if (req.body.bio !== undefined) user.bio = req.body.bio;

    // Skills
    if (req.body.offeredSkills !== undefined)
      user.offeredSkills = req.body.offeredSkills;

    if (req.body.requestedSkills !== undefined)
      user.requestedSkills = req.body.requestedSkills;

    const updatedUser = await user.save();

    res.status(200).json({
      _id: updatedUser._id,
      name: updatedUser.name,
      email: updatedUser.email,
      bio: updatedUser.bio,
      rating: updatedUser.rating,
      numReviews: updatedUser.numReviews,
      offeredSkills: updatedUser.offeredSkills,
      requestedSkills: updatedUser.requestedSkills,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

module.exports = {
  getProfile,
  getAllUsers,
  getUserById,
  updateProfile,
};