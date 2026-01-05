const redisClient = require("../Config/Redis");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const validate = require("../utils/validate");
const User = require("../models/Register_Schema");

/* ================= REGISTER ================= */
const register = async (req, res) => {
  try {
    validate(req.body);

    const { firstName, lastName, dob, email, password } = req.body;
    if (!firstName || !lastName || !dob || !email || !password) {
      throw new Error("Some fields are missing");
    }

    const exists = await User.findOne({ email });
    if (exists) throw new Error("User already exists");

    // ❌ NO hashing here (schema handles it)
    const user = await User.create(req.body);

    const token = jwt.sign(
      { _id: user._id },
      process.env.JWT_KEY,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
  httpOnly: true,
  secure: true,        // REQUIRED on HTTPS
  sameSite: "none",    // 🔥 REQUIRED for Netlify + Render
  maxAge: 60 * 60 * 1000,
});


    res.status(201).json({ message: "User Registered Successfully" });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/* ================= LOGIN ================= */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) throw new Error("Invalid Credentials");

    const user = await User.findOne({ email }).select("+password");
    if (!user) throw new Error("Invalid Credentials");

    const match = await bcrypt.compare(password, user.password);
    if (!match) throw new Error("Invalid Credentials");

    const token = jwt.sign(
      { _id: user._id },
      process.env.JWT_KEY,
      { expiresIn: "1h" }
    );

    res.cookie("token", token, {
  httpOnly: true,
  secure: true,        // REQUIRED on HTTPS
  sameSite: "none",    // 🔥 REQUIRED for Netlify + Render
  maxAge: 60 * 60 * 1000,
});


    res.status(200).json({ message: "Logged In Successfully" });
  } catch (err) {
    res.status(401).json({ error: err.message });
  }
};

/* ================= LOGOUT ================= */
const logout = async (req, res) => {
  try {
    const token = req.cookies?.token;
    if (!token) return res.status(400).send("Already logged out");

    const payload = jwt.verify(token, process.env.JWT_KEY);

    await redisClient.set(`token:${token}`, "blocked");
    await redisClient.expireAt(`token:${token}`, payload.exp);

    res.clearCookie("token");

    res.status(200).send("Logged out successfully");
  } catch (err) {
    res.status(500).send("Logout failed");
  }
};

/* ================= PROFILE ================= */
const getProfile = async (req, res) => {
  res.json(req.user);
};

/* ================= DELETE PROFILE ================= */
const deleteProfile = async (req, res) => {
  await User.findByIdAndDelete(req.user._id);
  res.send("Deleted Successfully");
};

module.exports = {
  register,
  login,
  logout,
  getProfile,
  deleteProfile,
};
