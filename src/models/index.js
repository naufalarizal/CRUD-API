const path = require('path');
const { Sequelize, DataTypes } = require('sequelize');
const dbPath = process.env.DB_PATH || path.resolve(process.cwd(), 'database.sqlite');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: dbPath,
  logging: false
});

const Category = require('./category')(sequelize, DataTypes);
const Product = require('./product')(sequelize, DataTypes);

Category.hasMany(Product, { foreignKey: 'category_id', onDelete: 'CASCADE' });
Product.belongsTo(Category, { foreignKey: 'category_id' });

module.exports = { sequelize, Sequelize, Category, Product };
