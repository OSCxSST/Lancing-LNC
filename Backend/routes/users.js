const express = require("express");
const {
  getUsers,
  getUser,
  updateProfile,
  updatePassword,
  deleteAccount,
  uploadAvatar,
  getFreelancers,
  getTopRatedFreelancers,
} = require("../controllers/users");
const { auth, admin } = require("../middleware/auth");

const router = express.Router();

// Protected routes
router.use(auth); // All routes below require authentication

router.route("/profile").get(getUser).put(updateProfile);

router.put("/update-password", updatePassword);
router.delete("/delete-account", deleteAccount);
router.post("/upload-avatar", uploadAvatar);

// Public freelancer routes
router.get("/freelancers", getFreelancers);
router.get("/freelancers/top-rated", getTopRatedFreelancers);

// Admin only routes
router.get("/", admin, getUsers);
router.get("/:id", admin, getUser);

module.exports = router;
