const Category = require("../Models/Category");

const createCategory = async (req, res) => {
  try {
    const { category } = req.body;
    const userId = req.user._id;

    if (!category) {
      return res.status(400).json({ message: "Category required" });
    }

    const existing = await Category.findOne({ category, user: userId });

    if (existing) {
      return res.status(409).json({ message: "Category already exists" });
    }

    const newCategory = new Category({ category, user: userId });
    await newCategory.save();

    res.status(201).json({
      message: "Category added successfully",
      success: true,
      data: newCategory,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

const getCategories = async (req, res) => {
  try {
    const userId = req.user._id;

    const categories = await Category.find({ user: userId }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      data: categories,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

const deleteCategory = async (req, res) => {
  try {
    const userId = req.user._id;
    const { id } = req.params;

    const category = await Category.findOne({ _id: id, user: userId });

    if (!category) {
      return res.status(404).json({ message: "Category not found" });
    }

    await Category.findByIdAndDelete(id);

    res.status(200).json({
      message: "Category deleted successfully",
      success: true,
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
};

module.exports = {
  createCategory,
  getCategories,
  deleteCategory,
};