import Category from "../models/Category.js";

// Get all categories
export const getAllCategoriesService = async () => {
  return await Category.find();
};

// Get category by ID
export const getCategoryByIdService = async (id) => {
  const category = await Category.findById(id);
  if (!category) throw new Error("Category not found");
  return category;
};

// Create category
export const createCategoryService = async (data) => {
  const category = new Category(data);
  return await category.save();
};

// Update category
export const updateCategoryService = async (id, data) => {
  const category = await Category.findById(id);
  if (!category) throw new Error("Category not found");

  category.name = data.name || category.name;
  category.description = data.description || category.description;

  return await category.save();
};

// Delete category
export const deleteCategoryService = async (id) => {
  const category = await Category.findById(id);
  if (!category) throw new Error("Category not found");

  await category.remove();
  return { message: "Category removed" };
};
