const jwt = require("jsonwebtoken");
const redisClient = require("../Config/Redis");
const User = require("../models/Register_Schema");

const Authentication = async (req, res, next) => {
  try {
    const token = req.cookies?.token;
    if (!token) {
      return res.status(401).json({ message: "Not authenticated" });
    }

    // 🔥 Redis blacklist check FIRST
    const isBlocked = await redisClient.exists(`token:${token}`);
    if (isBlocked === 1) {
      return res.status(401).json({ message: "Session expired" });
    }

    // Verify JWT
    const payload = jwt.verify(token, process.env.JWT_KEY);
    if (!payload?._id) {
      return res.status(401).json({ message: "Invalid token" });
    }

    // Fetch user (password excluded)
    const user = await User.findById(payload._id).select("-password");
    if (!user) {
      return res.status(401).json({ message: "Authentication failed" });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Authentication failed" });
  }
};

module.exports = Authentication;
