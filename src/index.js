const express = require('express');
const { sequelize, Category, Product } = require('./models');
const categoriesRouter = require('./routes/categories');
const productsRouter = require('./routes/products');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use('/categories', categoriesRouter);
app.use('/products', productsRouter);

app.get('/', (req, res) => {
  res.json({ message: 'Node.js CRUD REST API is running' });
});

async function start() {
  try {
    await sequelize.sync();
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  } catch (err) {
    console.error('Unable to start server:', err);
  }
}

start();
