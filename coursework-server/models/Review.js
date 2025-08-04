// models/Review.js
module.exports = (sequelize, DataTypes) => {
  const Review = sequelize.define('Review', {
    rating: {
      type: DataTypes.INTEGER,
      validate: {
        min: 1,
        max: 5
      }
    },
    comment: DataTypes.TEXT,
    userId: DataTypes.INTEGER,
    mealId: DataTypes.INTEGER
  }, {
    tableName: 'reviews'
  });

  return Review;
};