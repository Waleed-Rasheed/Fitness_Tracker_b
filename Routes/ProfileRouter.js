const express = require("express");
const ProfileRouter = express.Router();

const {
  getProfile,
  upsertProfile,
  updateProfileImage,
} = require("../Controllers/ProfileController");

const verifyToken = require("../Middlewares/Auth");

console.log("getProfile:", getProfile);
console.log("upsertProfile:", upsertProfile);
console.log("updateProfileImage:", updateProfileImage);
console.log("verifyToken:", verifyToken);

module.exports = ProfileRouter;