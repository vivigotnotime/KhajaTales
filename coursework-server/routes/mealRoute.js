// routes/mealRoute.js
const router = require('express').Router();
const mealController = require('../controller/mealController');
const authGuard = require('../middleware/authguard');
const AdminMiddleware = require('../middleware/isAdmin');
const fileUpload = require('../middleware/multer');

// Public routes
router.get('/', mealController.getAllMeals);
router.get('/weekly', mealController.getWeeklySpecials);

// Authenticated user routes
router.post('/:id/reviews', authGuard, mealController.addReview);

// Admin-only routes
router.post('/', authGuard, AdminMiddleware, fileUpload('image'), mealController.createMeal);
router.put('/:id', authGuard, AdminMiddleware, fileUpload('image'), mealController.updateMeal);
router.delete('/:id', authGuard, AdminMiddleware, mealController.deleteMeal);

module.exports = router;