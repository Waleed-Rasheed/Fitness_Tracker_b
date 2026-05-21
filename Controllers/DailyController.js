const Daily = require("../Models/Daily");
const Goal = require("../Models/Goal");

const getToday = () => new Date().toISOString().split("T")[0];

const addDaily = async (req, res) => {
  try {
    const userId = req.user._id;

    let { water, steps, calories, sleep, weight } = req.body;

    water = Number(water) || 0;
    steps = Number(steps) || 0;
    calories = Number(calories) || 0;
    sleep = Number(sleep) || 0;
    weight = weight !== undefined ? Number(weight) : null;

    const today = getToday();

    let daily = await Daily.findOne({ user: userId, date: today });
    const goal = await Goal.findOne({ user: userId });

    if (!daily) {
      daily = await Daily.create({
        user: userId,
        date: today,
        water: 0,
        steps: 0,
        calories: 0,
        sleep: 0,
        weight: 0,
        weightHistory: [],
      });
    }

    const limits = {
      water: goal?.water || 0,
      steps: goal?.steps || 0,
      calories: goal?.calories || 0,
      sleep: goal?.sleep || 0,
    };

    let message = "Added successfully";
    let status = "success";

    const updateField = (field, value) => {
      if (!value) return;

      const limit = limits[field];

      if (!limit) {
        daily[field] = (daily[field] || 0) + value;
        return;
      }

      if (daily[field] >= limit) {
        message = `${field} target already complete`;
        status = "done";
        return;
      }

      if (daily[field] + value > limit) {
        message = `${field} exceeds target`;
        status = "limit";
        return;
      }

      daily[field] += value;
    };

    updateField("water", water);
    updateField("steps", steps);
    updateField("calories", calories);
    updateField("sleep", sleep);

    if (weight !== null && !isNaN(weight)) {
      daily.weight = (daily.weight || 0) + weight;

      daily.weightHistory = daily.weightHistory || [];

      daily.weightHistory.push({
        value: daily.weight,
        date: new Date(),
      });
    }

    await daily.save();

    return res.status(200).json({
      success: true,
      message,
      status,
      data: daily,
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const getDaily = async (req, res) => {
  try {
    const userId = req.user._id;
    const today = getToday();

    let daily = await Daily.findOne({ user: userId, date: today });

    if (!daily) {
      daily = {
        water: 0,
        steps: 0,
        calories: 0,
        sleep: 0,
        weight: 0,
        weightHistory: [],
      };
    }

    return res.status(200).json({
      success: true,
      data: daily,
    });

  } catch (err) {
    console.log(err);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

module.exports = { addDaily, getDaily };