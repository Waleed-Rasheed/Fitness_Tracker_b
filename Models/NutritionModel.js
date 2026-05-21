const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const NutritionModel = new Schema({

    nName: { type: String, required: true },
    nCalories: { type: String, required: true },
    nProtein: { type: String, required: true },

    type: {
      type: String,
      enum: ["Breakfast", "Lunch", "Dinner", "Snacks"],
      default: "Breakfast",
    },

    user: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "User",
          required: true,
        },
  },
  { timestamps: true }
);

const Nutrition= mongoose.model('Nutrition', NutritionModel);
module.exports = Nutrition;