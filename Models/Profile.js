const mongoose = require("mongoose");

const ProfileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    image: {
      type: String,
      default:
        "https://t4.ftcdn.net/jpg/02/45/56/35/360_F_245563558_XH9Pe5LJI2kr7VQuzQKAjAbz9PAyejG1.jpg",
    },

    age: {
      type: Number,
      default: null,
    },

    address: {
      type: String,
      default: "",
    },

    goal: {
      type: String,
      default: "",
    },

    bio: {
      type: String,
      default: "",
    },

    weight: {
      type: Number,
      default: null,
    },

    height: {
      type: Number,
      default: null,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Profile", ProfileSchema);