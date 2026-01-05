const Reminder = require("../models/ReminderSchema");

const addReminder = async (req, res) => {
  console.log("USER:", req.user);
    console.log("BODY:", req.body);
  try {
    const reminder = await Reminder.create({
      userId: req.user.id,
      ...req.body,
    });
    res.status(201).json(reminder);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getReminders = async (req, res) => {
  const reminders = await Reminder.find({ userId: req.user.id });
  res.json(reminders);
};

const updateReminder = async (req, res) => {
  const reminder = await Reminder.findOneAndUpdate(
    { _id: req.params.id, userId: req.user.id },
    req.body,
    { new: true }
  );
  res.json(reminder);
};

const deleteReminder = async (req, res) => {
  await Reminder.findOneAndDelete({
    _id: req.params.id,
    userId: req.user.id,
  });
  res.json({ message: "Deleted" });
};

module.exports = {
  addReminder,
  getReminders,
  updateReminder,
  deleteReminder,
};
