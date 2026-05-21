const Nutrition = require("../Models/NutritionModel");


const createNutrition = async (req, res) => {
  try {
    const { nName, nCalories, nProtein, type } = req.body;

    if (!nName || !nCalories || !nProtein) {
      return res.status(400).json({
        success: false,
        message: "Name, Calories and Protein are required",
      });
    }

    const userId = req.user._id;

    const nExist = await Nutrition.findOne({
      nName,
      user: userId,
    });

    if (nExist) {
      return res.status(409).json({
        success: false,
        message: "Nutrition already exists for this user",
      });
    }

    const newNutrition = new Nutrition({
      nName,
      nCalories,
      nProtein,
      type,
      user: userId,
    });

    await newNutrition.save();

    res.status(201).json({
      success: true,
      message: "Nutrition created successfully",
      data: newNutrition,
    });
  } catch (error) {
    console.log("CREATE ERROR:", error);
    res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};

const getNutrition = async (req, res) => {
  try {
    const userId = req.user._id;

    const data = await Nutrition.find({ user: userId })
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: data.length,
      data,
    });
  } catch (err) {
    console.log("GET ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const deleteNutrition = async (req, res) => {
  try {
    const deleted = await Nutrition.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id,
    });

    if (!deleted) {
      return res.status(404).json({
        success: false,
        message: "Nutrition not found or unauthorized",
      });
    }

    res.status(200).json({
      success: true,
      message: "Deleted successfully",
    });
  } catch (err) {
    console.log("DELETE ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


const updateNutrition = async (req, res) => {
  try {
    const { nName, nCalories, nProtein, type } = req.body;

    const updated = await Nutrition.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user._id,
      },
      {
        nName,
        nCalories,
        nProtein,
        type,
      },
      { new: true }
    );

    if (!updated) {
      return res.status(404).json({
        success: false,
        message: "Nutrition not found or unauthorized",
      });
    }

    res.status(200).json({
      success: true,
      message: "Updated successfully",
      data: updated,
    });
  } catch (err) {
    console.log("UPDATE ERROR:", err);
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

module.exports = {
  createNutrition,
  getNutrition,
  deleteNutrition,
  updateNutrition,
};