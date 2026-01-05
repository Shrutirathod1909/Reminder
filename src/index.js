const express = require("express");
const app = express();
require("dotenv").config();

const cookieParser = require("cookie-parser");
const connectToDatabase = require("./Config/DB");
const redisClient = require("./Config/Redis");

const UserAuth = require("./Router/UserAuth");
const ReminderRouter = require("./Router/ReminderRouter");

const cors = require("cors");

// 🔥 Middlewares (ORDER MATTERS)
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  })
);

app.use(cookieParser());
app.use(express.json());

// 🔥 Routes
app.use("/User", UserAuth);
app.use("/api/reminder", ReminderRouter);

// 🔍 Test route
app.get("/testing", (req, res) => {
  res.send("Everything is working fine");
});

// 🚀 Start server AFTER DB connection
const initializeConnection = async () => {
  try {
    await connectToDatabase(); // ✅ Redis already connected internally
    console.log("DB connected");

    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  } catch (err) {
    console.error("Startup Error:", err);
  }
};

initializeConnection();
