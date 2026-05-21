const Goal = require("../Models/Goal.js");

const saveGoal = async (req, res) => {
  try {
    const userId = req.user._id;

    const { water, steps, calories, sleep, weight } = req.body;

    let goal = await Goal.findOne({ user: userId });

    if (goal) {
      goal.water = water ?? goal.water;
      goal.steps = steps ?? goal.steps;
      goal.calories = calories ?? goal.calories;
      goal.sleep = sleep ?? goal.sleep;
      goal.weight = weight ?? goal.weight;

      await goal.save();

      return res.status(200).json({
        success: true,
        message: "Goal updated successfully",
        data: goal,
      });
    }

    goal = await Goal.create({
      user: userId,
      water,
      steps,
      calories,
      sleep,
      weight,
    });

    return res.status(201).json({
      success: true,
      message: "Goal created successfully",
      data: goal,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const getGoal = async (req, res) => {
  try {
    const userId = req.user._id;

    const goal = await Goal.findOne({ user: userId });

    return res.status(200).json({
      success: true,
      data: goal || {
        water: 0,
        steps: 0,
        calories: 0,
        sleep: 0,
        weight: 0,
      },
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = { saveGoal, getGoal };