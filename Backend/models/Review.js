const mongoose = require("mongoose");

const reviewSchema = new mongoose.Schema(
  {
    project: {
      type: mongoose.Schema.ObjectId,
      ref: "Project",
      required: true,
    },
    reviewer: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    reviewee: {
      type: mongoose.Schema.ObjectId,
      ref: "User",
      required: true,
    },
    rating: {
      type: Number,
      required: [true, "Please provide a rating"],
      min: [1, "Rating must be at least 1"],
      max: [5, "Rating cannot be more than 5"],
    },
    title: {
      type: String,
      required: [true, "Please provide a review title"],
      maxlength: [100, "Title cannot be more than 100 characters"],
    },
    comment: {
      type: String,
      required: [true, "Please provide a review comment"],
      maxlength: [1000, "Comment cannot be more than 1000 characters"],
    },
    criteria: {
      communication: {
        type: Number,
        min: 1,
        max: 5,
      },
      quality: {
        type: Number,
        min: 1,
        max: 5,
      },
      timeliness: {
        type: Number,
        min: 1,
        max: 5,
      },
      professionalism: {
        type: Number,
        min: 1,
        max: 5,
      },
      expertise: {
        type: Number,
        min: 1,
        max: 5,
      },
    },
    isPrivate: {
      type: Boolean,
      default: false,
    },
    isVerified: {
      type: Boolean,
      default: true,
    },
    helpfulCount: {
      type: Number,
      default: 0,
    },
    response: {
      comment: String,
      respondedAt: Date,
    },
    flags: [
      {
        reason: {
          type: String,
          enum: ["inappropriate", "spam", "fake", "other"],
        },
        flaggedBy: {
          type: mongoose.Schema.ObjectId,
          ref: "User",
        },
        flaggedAt: {
          type: Date,
          default: Date.now,
        },
      },
    ],
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Compound index to prevent duplicate reviews for same project
reviewSchema.index({ project: 1, reviewer: 1 }, { unique: true });

// Indexes for better query performance
reviewSchema.index({ reviewee: 1, rating: -1 });
reviewSchema.index({ reviewer: 1 });
reviewSchema.index({ createdAt: -1 });

// Virtual for average criteria rating
reviewSchema.virtual("averageCriteriaRating").get(function () {
  const criteria = this.criteria;
  if (!criteria) return null;

  const ratings = Object.values(criteria).filter((rating) => rating != null);
  if (ratings.length === 0) return null;

  const sum = ratings.reduce((total, rating) => total + rating, 0);
  return Math.round((sum / ratings.length) * 10) / 10;
});

// Static method to calculate average rating for a user
reviewSchema.statics.calcAverageRating = async function (userId) {
  const obj = await this.aggregate([
    {
      $match: { reviewee: userId, isPrivate: false },
    },
    {
      $group: {
        _id: "$reviewee",
        averageRating: { $avg: "$rating" },
        reviewCount: { $sum: 1 },
      },
    },
  ]);

  try {
    if (obj.length > 0) {
      await this.model("User").findByIdAndUpdate(userId, {
        "rating.average": Math.round(obj[0].averageRating * 10) / 10,
        "rating.count": obj[0].reviewCount,
      });
    } else {
      await this.model("User").findByIdAndUpdate(userId, {
        "rating.average": 0,
        "rating.count": 0,
      });
    }
  } catch (error) {
    console.error("Error calculating average rating:", error);
  }
};

// Call calcAverageRating after save
reviewSchema.post("save", function () {
  this.constructor.calcAverageRating(this.reviewee);
});

// Call calcAverageRating after remove
reviewSchema.post("remove", function () {
  this.constructor.calcAverageRating(this.reviewee);
});

module.exports = mongoose.model("Review", reviewSchema);
