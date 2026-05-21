const { Auth } = require("../Middlewares/Auth");
const express = require("express");
const categoryRouter = express.Router();

const {
  createCategory,
  getCategories,
  deleteCategory,
} = require("../controllers/categoryController");

categoryRouter.post("/add", Auth, createCategory);
categoryRouter.get("/all", Auth, getCategories);
categoryRouter.delete("/delete/:id", Auth, deleteCategory);

module.exports = categoryRouter;