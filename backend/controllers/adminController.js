const Swap = require("../models/Swap");
const User = require("../models/User");

// ==============================
// GET ADMIN DASHBOARD STATS
// ==============================
exports.getDashboardStats = async (req, res) => {
  try {
    const [totalUsers, totalSwaps, reportedSwaps] = await Promise.all([
      User.countDocuments(),
      Swap.countDocuments(),
      Swap.countDocuments({ reported: true }),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalUsers,
        totalSwaps,
        reportedSwaps,
      },
    });
  } catch (error) {
    console.error("Dashboard error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching dashboard stats",
    });
  }
};

// ==============================
// GET ALL REPORTED SWAPS
// ==============================
exports.getReportedSwaps = async (req, res) => {
  try {
    const swaps = await Swap.find({ reported: true })
      .populate("fromUser", "name email")
      .populate("toUser", "name email")
      .sort({ updatedAt: -1 });

    res.status(200).json({
      success: true,
      count: swaps.length,
      data: swaps,
    });
  } catch (error) {
    console.error("Admin fetch error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while fetching reported swaps",
    });
  }
};

// ==============================
// RESOLVE REPORT
// ==============================
exports.resolveReport = async (req, res) => {
  try {
    const swap = await Swap.findByIdAndUpdate(
      req.params.id,
      {
        reported: false,
        reportReason: null,
      },
      { new: true }
    );

    if (!swap) {
      return res.status(404).json({
        success: false,
        message: "Swap not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Report resolved successfully",
    });
  } catch (error) {
    console.error("Resolve error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while resolving report",
    });
  }
};

// ==============================
// FORCE CANCEL SWAP
// ==============================
exports.cancelSwapByAdmin = async (req, res) => {
  try {
    const swap = await Swap.findByIdAndUpdate(
      req.params.id,
      {
        status: "cancelled",
        reported: false,
      },
      { new: true }
    );

    if (!swap) {
      return res.status(404).json({
        success: false,
        message: "Swap not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Swap cancelled by admin",
    });
  } catch (error) {
    console.error("Cancel error:", error);
    res.status(500).json({
      success: false,
      message: "Server error while cancelling swap",
    });
  }
};