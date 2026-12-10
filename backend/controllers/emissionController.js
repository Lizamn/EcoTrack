
const Activity = require("../models/Activity");

// Illustrative emission factors in kg CO2e per unit.
// These factors must be verified against reliable sources before final submission.
const emissionFactors = {
  transport: {
  car: { factor: 0.243, unit: "km" },
  bus: { factor: 0.046, unit: "km" },
  train: { factor: 0.024, unit: "km" },
  bike: { factor: 0, unit: "km" },
},
  electricity: {
    electricity: { factor: 0.675, unit: "kWh" },
  },
  food: {
  vegetarian: { factor: 0.56, unit: "meal" },
  non_vegetarian: { factor: 1.34, unit: "meal" },
},
  waste: {
    general: { factor: 0.5, unit: "kg" },
    recycled: { factor: 0.1, unit: "kg" },
  },
};

const calculateEmissions = (category, activity, quantity) => {
  const selectedActivity = emissionFactors[category]?.[activity];

  if (!selectedActivity) {
    throw new Error("Invalid category or activity type");
  }

  return Number((quantity * selectedActivity.factor).toFixed(2));
};

exports.addActivity = async (req, res) => {
  try {
    const { category, activity, quantity, unit } = req.body || {};

    if (!category || !activity || !unit || quantity === undefined) {
      return res.status(400).json({
        message: "Please fill in all activity details",
      });
    }

    const numericQuantity = Number(quantity);

    if (!Number.isFinite(numericQuantity) || numericQuantity <= 0.01)  {
      return res.status(400).json({
        message: "Quantity must be a number greater than zero",
      });
    }

    const selectedActivity = emissionFactors[category]?.[activity];

    if (!selectedActivity) {
      return res.status(400).json({
        message: "Invalid category or activity type",
      });
    }

    if (unit !== selectedActivity.unit) {
      return res.status(400).json({
        message: `This activity requires the unit ${selectedActivity.unit}`,
      });
    }

    const emissions = calculateEmissions(
      category,
      activity,
      numericQuantity
    );

    const newActivity = await Activity.create({
      category,
      activity,
      quantity: numericQuantity,
      unit,
      emissions,
    });

    return res.status(201).json({
      message: "Activity saved successfully",
      data: newActivity,
    });
  } catch (error) {
    console.error("Add activity error:", error);

    return res.status(500).json({
      message: "Failed to save activity",
    });
  }
};
