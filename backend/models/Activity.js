
const mongoose = require("mongoose");

const activitySchema = new mongoose.Schema(
  {
    category: {
      type: String,
      required: true,
      enum: ["transport", "electricity", "food", "waste"],
    },

    activity: {
      type: String,
      required: true,
      trim: true,
    },

    quantity: {
      type: Number,
      required: true,
      min: 0.0100001,
    },

    unit: {
      type: String,
      required: true,
    },

    emissions: {
      type: Number,
      required: true,
      min: 0,
    },

    date: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Activity", activitySchema);
