const express = require("express");
const router = express.Router();
const Habit = require("../models/Habit");

// GET all habits
router.get("/", async (req, res) => {
  const habits = await Habit.find();
  res.json(habits);
});

// ADD habit
router.post("/", async (req, res) => {
  const habit = new Habit(req.body);
  await habit.save();
  res.json(habit);
});

// UPDATE habit
router.put("/:id", async (req, res) => {
  const habit = await Habit.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );
  res.json(habit);
});

module.exports = router;
