import Product from "../models/Product.js";

// Get all products
export const getAllProductsService = async () => {
  return await Product.find().populate("category", "name");
};

// Get product by ID
export const getProductByIdService = async (id) => {
  const product = await Product.findById(id).populate("category", "name");
  if (!product) throw new Error("Product not found");
  return product;
};

// Create product
export const createProductService = async (data) => {
  const product = new Product(data);
  return await product.save();
};

// Update product
export const updateProductService = async (id, data) => {
  const product = await Product.findById(id);
  if (!product) throw new Error("Product not found");

  product.name = data.name || product.name;
  product.description = data.description || product.description;
  product.price = data.price || product.price;
  product.category = data.category || product.category;
  product.countInStock = data.countInStock ?? product.countInStock;
  product.image = data.image || product.image;

  return await product.save();
};

// Delete product
export const deleteProductService = async (id) => {
  const product = await Product.findById(id);
  if (!product) throw new Error("Product not found");

  await product.remove();
  return { message: "Product removed" };
};
