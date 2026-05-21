const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const exerciseModel = new Schema( 
    
    {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "category",
      required: true,
    },

    difficulty: {
      type: String,
      enum: ["Beginner", "Intermediate", "Advanced"],
      default: "Intermediate",
    },

    equipment: {
      type: String,
      trim: true,
    },

    sets: {
      type: Number,
    },

    reps: {
      type: Number,
    },

    tags: [
      {
        type: String,
        trim: true,
      },
    ],

    instructions: {
      type: String,
      trim: true,
    },

    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);;

const exercise = mongoose.model('exercise', exerciseModel);
module.exports = exercise;

