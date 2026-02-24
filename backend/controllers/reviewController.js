const Swap = require("../models/Swap");

exports.getReviewsForUser = async (req, res) => {
  try {
    const userId = req.user._id;

    const reviews = await Swap.find({
      toUser: userId,
      status: "completed",
      rating: { $exists: true }
    }).populate("fromUser", "name");

    res.json(reviews);
  } catch (error) {
    console.error("Get reviews error:", error);
    res.status(500).json({ message: "Server error" });
  }
};
