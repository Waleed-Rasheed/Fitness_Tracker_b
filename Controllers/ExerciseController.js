const Exercise = require("../Models/ExerciseModel.js");

const createExercise = async (req, res) => {
  try {
    const {
      name,
      category,
      difficulty,
      equipment,
      sets,
      reps,
      tags,
      instructions,
    } = req.body;

    const userId = req.user._id;

    const tagsArray = tags ? tags.split(",").map(t => t.trim()) : [];

    const newExercise = new Exercise({
      name,
      category,
      difficulty,
      equipment,
      sets,
      reps,
      tags: tagsArray,
      instructions,
      user: userId,
    });

    await newExercise.save();

    res.status(201).json({
      success: true,
      message: "Add exercise success",
      data: newExercise,
    });

  } catch (err) {
    console.log(err);
    res.status(500).json({
      success: false,
      message: "Error",
    });
  }
};

const getExercise = async (req, res) => {
  try {
    const userId = req.user._id;

    const exercises = await Exercise.find({ user: userId })
     .populate("category", "category");

    res.status(200).json({
      success: true,
      data: exercises,
    });

  } catch (err) {
    console.log("ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Error fetching exercises",
    });
  }
};

const deleteExercise = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const deletedExercise = await Exercise.findOneAndDelete({
      _id: id,
      user: userId,
    });

    if (!deletedExercise) {
      return res.status(404).json({
        success: false,
        message: "Exercise not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Exercise deleted successfully",
      data: deletedExercise,
    });

  } catch (err) {
    console.log("DELETE ERROR:", err);

    res.status(500).json({
      success: false,
      message: "Error deleting exercise",
    });
  }
};

module.exports = {
  createExercise,
  getExercise,
  deleteExercise,
};