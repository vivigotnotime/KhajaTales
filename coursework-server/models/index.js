// models/index.js
const { Sequelize, DataTypes } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASS,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false
  }
);

// Import models with proper DataTypes passing
const Meal = require('./Meal')(sequelize, DataTypes);
const Review = require('./Review')(sequelize, DataTypes);

// Define associations
Meal.hasMany(Review);
Review.belongsTo(Meal);

module.exports = {
  sequelize,
  Meal,
  Review
};