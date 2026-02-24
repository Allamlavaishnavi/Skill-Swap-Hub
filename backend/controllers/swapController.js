const Swap = require("../models/swap");
const User = require("../models/User");
const mongoose = require("mongoose");

// ============================
// CREATE SWAP
// ============================
const Notification = require("../models/Notification"); // 🔔 Add at top of file

exports.createSwap = async (req, res) => {
  try {
    const { toUser, offeredSkill, requestedSkill } = req.body;

    if (!toUser || !offeredSkill || !requestedSkill) {
      return res.status(400).json({ message: "All fields are required" });
    }

    if (!mongoose.Types.ObjectId.isValid(toUser)) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    if (toUser === req.user._id.toString()) {
      return res.status(400).json({ message: "You cannot swap with yourself" });
    }

    const userExists = await User.findById(toUser);
    if (!userExists) {
      return res.status(404).json({ message: "User not found" });
    }

    // ✅ Create swap
    const swap = await Swap.create({
      fromUser: req.user._id,
      toUser,
      offeredSkill,
      requestedSkill,
      status: "pending",
      roadmap: [],
    });

    // ===============================
    // 🔔 STEP 5 — SAVE NOTIFICATION
    // ===============================
    await Notification.create({
      user: toUser,
      message: `You received a swap request from ${req.user.name}`,
      swapId: swap._id,
    });

    // ===============================
    // 🔔 REAL-TIME EMIT
    // ===============================
    const io = req.app.get("io");
    const onlineUsers = req.app.get("onlineUsers");

    const receiverSocketId = onlineUsers.get(toUser);

    if (receiverSocketId) {
      io.to(receiverSocketId).emit("notification", {
        message: `You received a swap request from ${req.user.name}`,
      });
    }

    res.status(201).json(swap);

  } catch (error) {
    console.error("Create swap error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ============================
// ACCEPT SWAP → IN_PROGRESS
// ============================
exports.acceptSwap = async (req, res) => {
  try {
    const swap = await Swap.findById(req.params.id);
    if (!swap) return res.status(404).json({ message: "Swap not found" });

    if (swap.toUser.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (swap.status !== "pending") {
      return res.status(400).json({ message: "Swap not pending" });
    }

    swap.status = "in_progress";
    swap.startDate = new Date();
    swap.endDate = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);

    await swap.save();
    res.json({ message: "Swap started", swap });
  } catch (error) {
    console.error("Accept swap error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



// ============================
// COMPLETE ROADMAP STEP
// ============================
exports.completeRoadmapStep = async (req, res) => {
  try {
    const { stepIndex } = req.body;

    const swap = await Swap.findById(req.params.id);
    if (!swap) return res.status(404).json({ message: "Swap not found" });

    if (swap.status !== "in_progress") {
      return res.status(400).json({ message: "Swap not in progress" });
    }

    const userId = req.user._id.toString();

    if (
      userId !== swap.fromUser.toString() &&
      userId !== swap.toUser.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    if (!swap.roadmap || !swap.roadmap[stepIndex]) {
      return res.status(400).json({ message: "Invalid step index" });
    }

    const step = swap.roadmap[stepIndex];

    if (userId === swap.fromUser.toString()) {
      step.completedByFromUser = true;
    }

    if (userId === swap.toUser.toString()) {
      step.completedByToUser = true;
    }

    await swap.save();
    res.json({ message: "Roadmap updated", roadmap: swap.roadmap });

  } catch (error) {
    console.error("Roadmap error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



// ============================
// CONFIRM SWAP COMPLETION
// ============================
exports.markSwapCompleted = async (req, res) => {
  try {
    const swap = await Swap.findById(req.params.id);
    if (!swap) return res.status(404).json({ message: "Swap not found" });

    if (swap.status !== "in_progress") {
      return res.status(400).json({ message: "Swap not in progress" });
    }

    const userId = req.user._id.toString();

    if (
      userId !== swap.fromUser.toString() &&
      userId !== swap.toUser.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    // Check roadmap completion
    const incomplete = swap.roadmap.some(
      (step) =>
        !step.completedByFromUser || !step.completedByToUser
    );

    if (incomplete) {
      return res.status(400).json({
        message: "All roadmap steps must be completed by both users",
      });
    }

    if (userId === swap.fromUser.toString()) {
      swap.completedByFromUser = true;
    }

    if (userId === swap.toUser.toString()) {
      swap.completedByToUser = true;
    }

    // Final completion
    if (swap.completedByFromUser && swap.completedByToUser) {
      swap.status = "completed";
    }

    await swap.save();

    res.json({
      message: "Completion recorded",
      status: swap.status,
    });

  } catch (error) {
    console.error("Completion error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



// ============================
// REQUEST EXTENSION
// ============================
exports.requestExtension = async (req, res) => {
  try {
    const swap = await Swap.findById(req.params.id);
    if (!swap) return res.status(404).json({ message: "Swap not found" });

    if (swap.status !== "in_progress") {
      return res.status(400).json({ message: "Swap not active" });
    }

    swap.extensionRequested = true;
    await swap.save();

    res.json({ message: "Extension requested" });
  } catch (error) {
    console.error("Extension error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



// ============================
// REPORT SWAP
// ============================
exports.reportSwap = async (req, res) => {
  try {
    const { reason } = req.body;

    const swap = await Swap.findById(req.params.id);
    if (!swap) return res.status(404).json({ message: "Swap not found" });

    swap.reported = true;
    swap.reportReason = reason;

    await swap.save();
    res.json({ message: "Swap reported successfully" });

  } catch (error) {
    console.error("Report error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



exports.rateSwap = async (req, res) => {
  try {
    const { rating, review } = req.body;

    if (!rating || rating < 1 || rating > 5) {
      return res.status(400).json({
        message: "Rating must be between 1 and 5",
      });
    }

    const swap = await Swap.findById(req.params.id);
    if (!swap) return res.status(404).json({ message: "Swap not found" });

    if (swap.status !== "completed") {
      return res.status(400).json({ message: "Swap not completed" });
    }

    const userId = req.user._id.toString();

    if (
      userId !== swap.fromUser.toString() &&
      userId !== swap.toUser.toString()
    ) {
      return res.status(403).json({ message: "Not authorized" });
    }

    const alreadyRated = swap.ratings.find(
      (r) => r.user.toString() === userId
    );

    if (alreadyRated) {
      return res.status(400).json({ message: "You already rated this swap" });
    }

    swap.ratings.push({
      user: req.user._id,
      rating,
      review,
    });

    await swap.save();

    res.json({ message: "Rated successfully" });
  } catch (error) {
    console.error("Rate error:", error);
    res.status(500).json({ message: "Server error" });
  }
};

// ============================
// GET SENT SWAPS
// ============================
exports.getSentSwaps = async (req, res) => {
  try {
    const swaps = await Swap.find({ fromUser: req.user._id })
      .populate("toUser", "name email")
      .sort({ createdAt: -1 });

    res.json(swaps);
  } catch (error) {
    console.error("Get sent swaps error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



// ============================
// GET RECEIVED SWAPS
// ============================
exports.getReceivedSwaps = async (req, res) => {
  try {
    const swaps = await Swap.find({ toUser: req.user._id })
      .populate("fromUser", "name email")
      .sort({ createdAt: -1 });

    res.json(swaps);
  } catch (error) {
    console.error("Get received swaps error:", error);
    res.status(500).json({ message: "Server error" });
  }
};



// ============================
// DASHBOARD STATS (FIXED COUNTS)
// ============================
exports.getDashboardStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const totalSwaps = await Swap.countDocuments({
      $or: [{ fromUser: userId }, { toUser: userId }],
    });

    const sentSwaps = await Swap.countDocuments({
      fromUser: userId,
    });

    const receivedSwaps = await Swap.countDocuments({
      toUser: userId,
    });

    const pending = await Swap.countDocuments({
      toUser: userId,
      status: "pending",
    });

    const inProgress = await Swap.countDocuments({
      $or: [{ fromUser: userId }, { toUser: userId }],
      status: "in_progress",
    });

    const completed = await Swap.countDocuments({
      $or: [{ fromUser: userId }, { toUser: userId }],
      status: "completed",
    });

    res.json({
      totalSwaps,
      sentSwaps,
      receivedSwaps,
      pending,
      inProgress,
      completed,
    });
  } catch (error) {
    console.error("Dashboard stats error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
exports.getProfileStats = async (req, res) => {
  try {
    const userId = req.user._id;

    const swaps = await Swap.find({
      $or: [{ fromUser: userId }, { toUser: userId }],
    });

    const total = swaps.length;

    const completed = swaps.filter(
      (swap) => swap.status === "completed"
    ).length;

    let totalRatings = 0;
    let ratingSum = 0;

    swaps.forEach((swap) => {
      swap.ratings.forEach((r) => {
        if (r.user.toString() !== userId.toString()) {
          totalRatings++;
          ratingSum += r.rating;
        }
      });
    });

    const avgRating =
      totalRatings === 0
        ? 0
        : (ratingSum / totalRatings).toFixed(1);

    res.json({
      total,
      completed,
      avgRating,
      reviewCount: totalRatings,
    });
  } catch (error) {
    console.error("Profile stats error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
// ============================
// GET MY RECEIVED REVIEWS
// ============================
exports.getMyReviews = async (req, res) => {
  try {
    const userId = req.user._id;

    const swaps = await Swap.find({
      status: "completed",
      $or: [{ fromUser: userId }, { toUser: userId }],
    }).populate("ratings.user", "name email");

    const myReviews = [];

    swaps.forEach((swap) => {
      swap.ratings.forEach((r) => {
        if (r.user._id.toString() !== userId.toString()) {
          myReviews.push({
            swapId: swap._id,
            rating: r.rating,
            review: r.review,
            user: r.user,
          });
        }
      });
    });

    res.json(myReviews);
  } catch (error) {
    console.error("Get reviews error:", error);
    res.status(500).json({ message: "Server error" });
  }
};