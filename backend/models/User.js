const mongoose = require("mongoose");

const userSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },

    // ⭐ ADD THESE NEW FIELDS (SAFE)
    bio: {
      type: String,
      default: "",
    },

    offeredSkills: {
      type: [String],
      default: [],
    },

    requestedSkills: {
      type: [String],
      default: [],
    },

    rating: {
      type: Number,
      default: 0,
    },

    numReviews: {
      type: Number,
      default: 0,
    },
    role: {
  type: String,
  enum: ["user", "admin"],
  default: "user"
},
  },
  { timestamps: true }
);

module.exports =mongoose.models.User || mongoose.model("User", userSchema);