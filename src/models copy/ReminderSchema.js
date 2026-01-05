const mongoose = require("mongoose");

const ReminderSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  title: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  category: { type: String, required: true },
  notes: { type: String, default: "" },

  repeat: { type: String,  enum: ["none", "daily", "weekly", "monthly","mon-fri"],default: "none" },       // daily, weekly, monthly
  notification: { type: Boolean, default: true },   // user wants alert?

  createdAt: { type: Date, default: Date.now },
});

let Reminder = mongoose.model("Reminder", ReminderSchema);
module.exports=Reminder;