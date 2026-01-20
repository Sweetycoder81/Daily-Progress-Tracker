const mongoose = require("mongoose");

const habitSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    target: { type: String },
    logs: { type: Object, default: {} },
    year: { type: Number, default: 2026 }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Habit", habitSchema);
