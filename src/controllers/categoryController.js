import Category from "../models/Category.js";
// Get all categories
export const getCategories = async (req, res) => {
  const categories = await Category.find();
  res.json(categories);
};

// Get category by ID
export const getCategoryById = async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (category) res.json(category);
  else res.status(404).json({ message: "Category not found" });
};

// Create category
export const createCategory = async (req, res) => {
  const { name, description } = req.body;
  const category = new Category({ name, description });
  const createdCategory = await category.save();
  res.status(201).json(createdCategory);
};

// Update category
export const updateCategory = async (req, res) => {
  const { name, description } = req.body;
  const category = await Category.findById(req.params.id);

  if (category) {
    category.name = name || category.name;
    category.description = description || category.description;

    const updatedCategory = await category.save();
    res.json(updatedCategory);
  } else {
    res.status(404).json({ message: "Category not found" });
  }
};

// Delete category
export const deleteCategory = async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (category) {
    await category.remove();
    res.json({ message: "Category removed" });
  } else {
    res.status(404).json({ message: "Category not found" });
  }
};
