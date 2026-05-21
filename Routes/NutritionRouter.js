const { Auth } = require('../Middlewares/Auth');
const express = require('express');
const NutritionRouter = express.Router();

const { createNutrition, getNutrition , deleteNutrition  } = require('../controllers/NutritionController');



NutritionRouter.post('/add', Auth, createNutrition);
NutritionRouter.get('/all', Auth,  getNutrition);
NutritionRouter.delete('/delete/:id',  Auth, deleteNutrition);

module.exports = NutritionRouter;