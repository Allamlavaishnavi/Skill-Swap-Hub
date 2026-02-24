const mongoose = require("mongoose");

const swapSchema = new mongoose.Schema(
  {
    // ============================
    // USERS
    // ============================
    fromUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    toUser: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // ============================
    // SKILLS
    // ============================
    offeredSkill: {
      type: String,
      required: true,
      trim: true,
    },

    requestedSkill: {
      type: String,
      required: true,
      trim: true,
    },

    // ============================
    // STATUS
    // ============================
    status: {
      type: String,
      enum: [
        "pending",
        "accepted",
        "in_progress",
        "completed",
        "rejected",
        "cancelled",
        "expired",
      ],
      default: "pending",
      index: true,
    },

    // ============================
    // AI GENERATED ROADMAP
    // ============================
    roadmap: [
      {
        title: {
          type: String,
          required: true,
        },
        description: String,

        deadline: Date,

        completedByFromUser: {
          type: Boolean,
          default: false,
        },

        completedByToUser: {
          type: Boolean,
          default: false,
        },
      },
    ],

    // ============================
    // DURATION
    // ============================
    startDate: Date,
    endDate: Date,

    // ============================
    // PROGRESS TRACKING
    // ============================
    progressPercentage: {
      type: Number,
      default: 0,
      min: 0,
      max: 100,
    },

    // ============================
    // EXTENSION MANAGEMENT
    // ============================
    extension: {
      requested: {
        type: Boolean,
        default: false,
      },

      requestedBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
      },

      reason: String,

      approved: {
        type: Boolean,
        default: false,
      },

      newEndDate: Date,
    },

    // ============================
    // COMPLETION CONFIRMATION
    // ============================
    completedByFromUser: {
      type: Boolean,
      default: false,
    },

    completedByToUser: {
      type: Boolean,
      default: false,
    },

    // ============================
    // PROOF UPLOADS
    // ============================
    proofs: [
      {
        uploadedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
        },

        fileUrl: String,
        message: String,

        uploadedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],

    // ============================
// MULTI-RATING SYSTEM
// ============================
ratings: [
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    review: {
      type: String,
      trim: true,
    },
  },
],

    // ============================
    // MONITORING
    // ============================
    reported: {
      type: Boolean,
      default: false,
    },

    reportReason: String,
  },
  { timestamps: true }
);



// ============================
// AUTO PROGRESS CALCULATION
// ============================

swapSchema.pre("save", function (next) {
  if (this.roadmap && this.roadmap.length > 0) {
    const total = this.roadmap.length;

    const completed = this.roadmap.filter(
      (step) => step.completedByFromUser && step.completedByToUser
    ).length;

    this.progressPercentage = Math.round((completed / total) * 100);
  } else {
    this.progressPercentage = 0;
  }

  next();
});



// ============================
// SAFE MODEL EXPORT (NO OVERWRITE ERROR)
// ============================

module.exports =
  mongoose.models.Swap || mongoose.model("Swap", swapSchema);