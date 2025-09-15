const express = require("express");
const {
  getReviews,
  getReview,
  createReview,
  updateReview,
  deleteReview,
  getUserReviews,
} = require("../controllers/reviews");
const { auth } = require("../middleware/auth");

const router = express.Router();

// Public routes
router.get("/", getReviews);
router.get("/user/:userId", getUserReviews);
router.get("/:id", getReview);

// Protected routes
router.use(auth);

router.post("/", createReview);
router.route("/:id").put(updateReview).delete(deleteReview);

module.exports = router;
