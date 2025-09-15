const mongoose = require("mongoose");

const bidSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.ObjectId,
      ref: "Project",
      required: true,
    },
    freelancer: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    coverLetter: {
      type: String,
      required: [true, "Please provide a cover letter"],
      maxlength: [1000, "Cover letter cannot be more than 1000 characters"],
    },
    proposedBudget: {
      amount: {
        type: Number,
        required: [true, "Please provide proposed budget"],
        min: [5, "Budget must be at least $5"],
      },
      currency: {
        type: String,
        default: "USD",
      },
    },
    timeline: {
      duration: {
        type: Number,
        required: [true, "Please provide estimated duration"],
      },
      unit: {
        type: String,
        enum: ["days", "weeks", "months"],
        required: true,
      },
    },
    milestones: [
      {
        title: String,
        description: String,
        amount: Number,
        duration: Number,
        deliverables: [String],
      },
    ],
    attachments: [
      {
        filename: String,
        originalName: String,
        path: String,
        size: Number,
        mimetype: String,
      },
    ],
    status: {
      type: String,
      enum: ["submitted", "shortlisted", "accepted", "rejected", "withdrawn"],
      default: "submitted",
    },
    questions: [
      {
        question: String,
        answer: String,
        askedAt: {
          type: Date,
          default: Date.now,
        },
        answeredAt: Date,
      },
    ],
    clientFeedback: {
      message: String,
      rating: {
        type: Number,
        min: 1,
        max: 5,
      },
      feedbackDate: Date,
    },
    isHighlighted: {
      type: Boolean,
      default: false,
    },
    submittedAt: {
      type: Date,
      default: Date.now,
    },
    respondedAt: Date,
    validUntil: {
      type: Date,
      default: function () {
        return new Date(Date.now() + 15 * 24 * 60 * 60 * 1000); // 15 days from now
      },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Compound index to prevent duplicate bids
bidSchema.index({ project: 1, freelancer: 1 }, { unique: true });

// Indexes for better query performance
bidSchema.index({ project: 1, status: 1 });
bidSchema.index({ freelancer: 1, status: 1 });
bidSchema.index({ "proposedBudget.amount": 1 });
bidSchema.index({ submittedAt: -1 });

// Virtual for total milestone amount
bidSchema.virtual("totalMilestoneAmount").get(function () {
  return this.milestones.reduce(
    (total, milestone) => total + (milestone.amount || 0),
    0
  );
});

// Pre-save middleware
bidSchema.pre("save", function (next) {
  if (this.status === "accepted" && !this.respondedAt) {
    this.respondedAt = new Date();
  }
  next();
});

module.exports = mongoose.model("Bid", bidSchema);
