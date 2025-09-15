const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide project title"],
      trim: true,
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    description: {
      type: String,
      required: [true, "Please provide project description"],
      maxlength: [2000, "Description cannot be more than 2000 characters"],
    },
    category: {
      type: String,
      required: [true, "Please select a category"],
      enum: [
        "web-development",
        "mobile-development",
        "design",
        "writing",
        "marketing",
        "data-science",
        "devops",
        "consulting",
        "other",
      ],
    },
    subcategory: {
      type: String,
      required: [true, "Please select a subcategory"],
    },
    skillsRequired: [
      {
        type: String,
        required: true,
      },
    ],
    budget: {
      type: {
        type: String,
        enum: ["fixed", "hourly"],
        required: true,
      },
      amount: {
        type: Number,
        required: [true, "Please provide budget amount"],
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
        required: [true, "Please provide project duration"],
      },
      unit: {
        type: String,
        enum: ["days", "weeks", "months"],
        required: true,
      },
      startDate: {
        type: Date,
      },
      endDate: {
        type: Date,
      },
    },
    client: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    assignedFreelancer: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
    },
    status: {
      type: String,
      enum: [
        "draft",
        "open",
        "in-progress",
        "review",
        "completed",
        "cancelled",
      ],
      default: "open",
    },
    priority: {
      type: String,
      enum: ["low", "medium", "high", "urgent"],
      default: "medium",
    },
    attachments: [
      {
        filename: String,
        originalName: String,
        path: String,
        size: Number,
        mimetype: String,
      },
    ],
    requirements: [
      {
        title: String,
        description: String,
        isRequired: {
          type: Boolean,
          default: true,
        },
      },
    ],
    milestones: [
      {
        title: String,
        description: String,
        amount: Number,
        dueDate: Date,
        status: {
          type: String,
          enum: ["pending", "in-progress", "completed", "approved"],
          default: "pending",
        },
        deliverables: [String],
      },
    ],
    visibility: {
      type: String,
      enum: ["public", "private", "invited-only"],
      default: "public",
    },
    location: {
      type: String,
      enum: ["remote", "on-site", "hybrid"],
      default: "remote",
    },
    experienceLevel: {
      type: String,
      enum: ["entry", "intermediate", "expert"],
      required: true,
    },
    proposalCount: {
      type: Number,
      default: 0,
    },
    viewCount: {
      type: Number,
      default: 0,
    },
    isUrgent: {
      type: Boolean,
      default: false,
    },
    isFeatured: {
      type: Boolean,
      default: false,
    },
    tags: [String],
    postedAt: {
      type: Date,
      default: Date.now,
    },
    expiresAt: {
      type: Date,
      default: function () {
        return new Date(Date.now() + 30 * 24 * 60 * 60 * 1000); // 30 days from now
      },
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for bids
projectSchema.virtual("bids", {
  ref: "Bid",
  localField: "_id",
  foreignField: "project",
  justOne: false,
});

// Virtual for questions
projectSchema.virtual("questions", {
  ref: "Question",
  localField: "_id",
  foreignField: "project",
  justOne: false,
});

// Indexes for better query performance
projectSchema.index({ category: 1, status: 1 });
projectSchema.index({ client: 1, status: 1 });
projectSchema.index({ skillsRequired: 1 });
projectSchema.index({ "budget.amount": 1 });
projectSchema.index({ createdAt: -1 });
projectSchema.index({ expiresAt: 1 });

// Pre-save middleware
projectSchema.pre("save", function (next) {
  // Set end date based on duration
  if (this.timeline.startDate && this.timeline.duration && this.timeline.unit) {
    const start = new Date(this.timeline.startDate);
    let multiplier = 1;

    switch (this.timeline.unit) {
      case "days":
        multiplier = 1;
        break;
      case "weeks":
        multiplier = 7;
        break;
      case "months":
        multiplier = 30;
        break;
    }

    this.timeline.endDate = new Date(
      start.getTime() +
        this.timeline.duration * multiplier * 24 * 60 * 60 * 1000
    );
  }

  next();
});

module.exports = mongoose.model("Project", projectSchema);
