// models/Meal.js
module.exports = (sequelize, DataTypes) => {
  const Meal = sequelize.define('Meal', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    price: {
      type: DataTypes.FLOAT,
      allowNull: false
    },
    description: DataTypes.TEXT,
    category: DataTypes.STRING,
    calories: DataTypes.INTEGER,
    imageUrl: DataTypes.STRING,
    isWeeklySpecial: {
      type: DataTypes.BOOLEAN,
      defaultValue: false
    }
  }, {
    tableName: 'meals'
  });

  return Meal;
};