
const express = require("express");
const router = express.Router();

const Activity = require("../models/Activity");
const { addActivity } = require("../controllers/emissionController");

// GET all activities
router.get("/", async (req, res) => {
  try {
    const activities = await Activity.find().sort({ date: -1 });

    res.status(200).json(activities);
  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch activities",
      error: error.message,
    });
  }
});

// POST a new activity with automatic emission calculation
router.post("/", addActivity);
// GET current month's total emissions
router.get("/monthly", async (req, res) => {
  try {
    const now = new Date();

    const startOfMonth = new Date(
      now.getFullYear(),
      now.getMonth(),
      1
    );

    const startOfNextMonth = new Date(
      now.getFullYear(),
      now.getMonth() + 1,
      1
    );

    const monthlyActivities = await Activity.find({
      date: {
        $gte: startOfMonth,
        $lt: startOfNextMonth,
      },
    });

    const totalEmissions = monthlyActivities.reduce(
      (total, activity) => total + activity.emissions,
      0
    );

    res.status(200).json({
      month: now.toLocaleString("default", { month: "long" }),
      totalEmissions: Number(totalEmissions.toFixed(2)),
      activityCount: monthlyActivities.length,
    });
  } catch (error) {
    res.status(500).json({
      message: "Failed to calculate monthly emissions",
    });
  }
});

module.exports = router;
