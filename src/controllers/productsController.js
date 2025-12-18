const { Product, Category } = require('../models');

async function createProduct(req, res) {
  try {
    const { name, price, category_id } = req.body;
    if (!name || typeof price === 'undefined' || !category_id) {
      return res.status(400).json({ error: 'name, price and category_id are required' });
    }
    const category = await Category.findByPk(category_id);
    if (!category) return res.status(400).json({ error: 'Invalid category_id' });
    const product = await Product.create({ name, price, category_id });
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function listProducts(req, res) {
  try {
    const products = await Product.findAll({ include: [{ model: Category }] });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function getProduct(req, res) {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id, { include: [{ model: Category }] });
    if (!product) return res.status(404).json({ error: 'Product not found' });
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function updateProduct(req, res) {
  try {
    const { id } = req.params;
    const { name, price, category_id } = req.body;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    if (category_id) {
      const category = await Category.findByPk(category_id);
      if (!category) return res.status(400).json({ error: 'Invalid category_id' });
      product.category_id = category_id;
    }
    if (name) product.name = name;
    if (typeof price !== 'undefined') product.price = price;
    await product.save();
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

async function deleteProduct(req, res) {
  try {
    const { id } = req.params;
    const product = await Product.findByPk(id);
    if (!product) return res.status(404).json({ error: 'Product not found' });
    await product.destroy();
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

module.exports = {
  createProduct,
  listProducts,
  getProduct,
  updateProduct,
  deleteProduct
};
