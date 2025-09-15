const express = require("express");
const {
  register,
  login,
  logout,
  getMe,
  forgotPassword,
  resetPassword,
  verifyEmail,
} = require("../controllers/auth");
const { auth } = require("../middleware/auth");

const router = express.Router();

// Public routes
router.post("/register", register);
router.post("/login", login);
router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:resettoken", resetPassword);
router.get("/verify-email/:token", verifyEmail);

// Protected routes
router.post("/logout", auth, logout);
router.get("/me", auth, getMe);

module.exports = router;
