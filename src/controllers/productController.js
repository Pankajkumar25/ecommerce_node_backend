import Product from "../models/Product.js";

// Get all products
export const getProducts = async (req, res) => {
  const products = await Product.find().populate("category", "name");
  res.json(products);
};

// Get product by ID
export const getProductById = async (req, res) => {
  const product = await Product.findById(req.params.id).populate(
    "category",
    "name"
  );
  if (product) res.json(product);
  else res.status(404).json({ message: "Product not found" });
};

// Create new product
export const createProduct = async (req, res) => {
  const { name, description, price, category } = req.body;
  const product = new Product({ name, description, price, category });
  const createdProduct = await product.save();
  res.status(201).json(createdProduct);
};

// Update product
export const updateProduct = async (req, res) => {
  const { name, description, price, category } = req.body;
  const product = await Product.findById(req.params.id);

  if (product) {
    product.name = name || product.name;
    product.description = description || product.description;
    product.price = price || product.price;
    product.category = category || product.category;

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } else {
    res.status(404).json({ message: "Product not found" });
  }
};

// Delete product
export const deleteProduct = async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (product) {
    await product.remove();
    res.json({ message: "Product removed" });
  } else {
    res.status(404).json({ message: "Product not found" });
  }
};
