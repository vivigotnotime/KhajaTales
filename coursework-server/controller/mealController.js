const { Meal, Review } = require('../models/index');

// 1. Get all meals (with optional filtering)
const getAllMeals = async (req, res) => {
  try {
    const { category, isWeeklySpecial } = req.query;
    const whereClause = {};
    
    if (category) whereClause.category = category;
    if (isWeeklySpecial) whereClause.isWeeklySpecial = true;

    const meals = await Meal.findAll({ where: whereClause });
    res.json({ success: true, meals });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: "Failed to fetch meals", 
      error: error.message 
    });
  }
};

// 2. Create a new meal (for admin)
const createMeal = async (req, res) => {
  try {
    const { name, price, description, category, calories } = req.body;
    
    if (!name || !price || !category) {
      return res.status(400).json({ 
        success: false, 
        message: "Name, price, and category are required" 
      });
    }

    const imageUrl = req.files?.length ? req.files[0].path : null;
    const meal = await Meal.create({ 
      name, 
      price, 
      description, 
      category, 
      calories,
      imageUrl 
    });

    res.status(201).json({ success: true, meal });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: "Failed to create meal", 
      error: error.message 
    });
  }
};

// 3. Update a meal (for admin)
const updateMeal = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const imageUrl = req.files?.length ? req.files[0].path : undefined;

    if (imageUrl) updates.imageUrl = imageUrl;

    const [updated] = await Meal.update(updates, { where: { id } });
    
    if (!updated) {
      return res.status(404).json({ 
        success: false, 
        message: "Meal not found" 
      });
    }

    const updatedMeal = await Meal.findByPk(id);
    res.json({ success: true, meal: updatedMeal });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: "Failed to update meal", 
      error: error.message 
    });
  }
};

// 4. Delete a meal (for admin)
const deleteMeal = async (req, res) => {
  try {
    const { id } = req.params;
    const deleted = await Meal.destroy({ where: { id } });
    
    if (!deleted) {
      return res.status(404).json({ 
        success: false, 
        message: "Meal not found" 
      });
    }

    res.json({ success: true, message: "Meal deleted" });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: "Failed to delete meal", 
      error: error.message 
    });
  }
};

// 5. Get weekly specials
const getWeeklySpecials = async (req, res) => {
  try {
    const meals = await Meal.findAll({ 
      where: { isWeeklySpecial: true } 
    });
    res.json({ success: true, meals });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: "Failed to fetch weekly specials", 
      error: error.message 
    });
  }
};

// 6. Add a review to a meal (for authenticated users)
const addReview = async (req, res) => {
  try {
    const { id: mealId } = req.params;
    const { rating, comment } = req.body;
    const userId = req.user.id; // From authGuard

    const review = await Review.create({ 
      userId, 
      mealId, 
      rating, 
      comment 
    });

    res.status(201).json({ success: true, review });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: "Failed to add review", 
      error: error.message 
    });
  }
};

module.exports = {
  getAllMeals,
  createMeal,
  updateMeal,
  deleteMeal,
  getWeeklySpecials,
  addReview
};