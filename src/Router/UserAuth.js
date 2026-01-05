const express = require("express");
const router = express.Router();

// ✅ CORRECT
const {
  register,
  login,
  logout,
  deleteProfile,
  getProfile,
} = require("../controllers/UserAuthent");

const Authentication = require("../middleware/Authentication");

// Public routes
router.post("/register", register);
router.post("/login", login);

// Protected routes
router.post("/logout", Authentication, logout);
router.get("/profile", Authentication, getProfile);
router.delete("/profile", Authentication, deleteProfile);

// ✅ Auth check route (FIXED)
router.get("/check", Authentication, (req, res) => {
  res.status(200).json({ user: req.user });
});

module.exports = router;
