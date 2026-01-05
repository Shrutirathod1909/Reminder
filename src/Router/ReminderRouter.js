const express = require("express");
const router = express.Router();

const Authentication = require("../MiddelWare/Authentication");
const {
  addReminder,
  getReminders,
  updateReminder,
  deleteReminder,
} = require("../Controllers/reminderController");

router.post("/add", Authentication, addReminder);
router.get("/", Authentication, getReminders);
router.put("/:id", Authentication, updateReminder);
router.delete("/:id", Authentication, deleteReminder);

module.exports = router;



