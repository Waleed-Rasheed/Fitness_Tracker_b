const { Auth } = require('../Middlewares/Auth');
const express = require("express");
const exerciseRouter = express.Router();

const { createExercise, getExercise, deleteExercise } = require("../Controllers/ExerciseController");

exerciseRouter.post("/add", Auth, createExercise);
exerciseRouter.get("/all", Auth, getExercise);

exerciseRouter.delete("/delete/:id", Auth, deleteExercise);

module.exports = exerciseRouter;