import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { mealApi } from '../api/api';
import { useCart } from '../contexts/CartContext';
import StarRating from './components/StarRating';
import { FiShoppingCart, FiHeart, FiClock, FiZap } from 'react-icons/fi';

const Menu = () => {
  const [allMeals, setAllMeals] = useState([]);
  const [weeklySpecials, setWeeklySpecials] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState({});
  const { addToCart } = useCart();

  // Fetch all meals and weekly specials
  useEffect(() => {
    const fetchData = async () => {
      try {
        setIsLoading(true);
        const [mealsResponse, specialsResponse] = await Promise.all([
          mealApi.getAll(),
          mealApi.getWeeklySpecials()
        ]);
        
        setAllMeals(mealsResponse?.data || []);
        setWeeklySpecials(specialsResponse?.data || []);
        
        // Initialize quantities
        const initialQuantities = {};
        mealsResponse?.data?.forEach(meal => {
          initialQuantities[meal.id] = 1;
        });
        specialsResponse?.data?.forEach(meal => {
          initialQuantities[meal.id] = 1;
        });
        setQuantity(initialQuantities);
      } catch (err) {
        console.error("Fetch error:", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  // Filter meals by category
  const filteredMeals = selectedCategory === 'all' 
    ? allMeals 
    : allMeals.filter(meal => meal.category === selectedCategory);

  // Unique categories for filter buttons
  const categories = ['all', ...new Set(allMeals.map(meal => meal.category))];

  const handleAddToCart = (meal) => {
    addToCart({
      ...meal,
      quantity: quantity[meal.id] || 1
    });
  };

  const updateQuantity = (id, value) => {
    const newValue = Math.max(1, Math.min(10, value));
    setQuantity(prev => ({
      ...prev,
      [id]: newValue
    }));
  };

  if (isLoading) return (
    <div className="min-h-screen pt-24 flex justify-center">
      <div className="flex flex-col items-center">
        <div className="w-8 h-8 border-4 border-green-500 border-t-transparent rounded-full animate-spin mb-2"></div>
        <p>Loading delicious meals...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen pt-24 px-4 sm:px-6 lg:px-8 bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-green-500 to-teal-600 rounded-xl p-8 mb-12 text-white">
        <h1 className="text-4xl font-bold mb-4">Our Delicious Menu</h1>
        <p className="text-xl mb-6">Discover authentic flavors crafted with passion</p>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center bg-white/20 p-3 rounded-lg">
            <FiClock className="mr-2" /> 30 min delivery
          </div>
          <div className="flex items-center bg-white/20 p-3 rounded-lg">
            <FiZap className="mr-2" /> 100+ dishes available
          </div>
        </div>
      </div>

      {/* Weekly Specials Section */}
      {weeklySpecials.length > 0 && (
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6 text-gray-800 flex items-center">
            <span className="bg-yellow-400 text-yellow-800 rounded-full p-2 mr-3">🌟</span>
            Weekly Specials
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {weeklySpecials.map((meal) => (
              <MealCard 
                key={meal.id} 
                meal={meal} 
                onAddToCart={handleAddToCart}
                quantity={quantity[meal.id] || 1}
                updateQuantity={updateQuantity}
                isSpecial={true}
              />
            ))}
          </div>
        </section>
      )}

      {/* Category Filters */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Browse Categories</h2>
        <div className="flex flex-wrap gap-3">
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full capitalize transition-all ${
                selectedCategory === category 
                  ? 'bg-green-600 text-white shadow-md' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 shadow-sm'
              }`}
            >
              {category.replace('-', ' ')}
            </button>
          ))}
        </div>
      </div>

      {/* Main Menu Grid */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          {selectedCategory === 'all' ? 'All Dishes' : `${selectedCategory.replace('-', ' ')}`}
        </h2>
        
        {filteredMeals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredMeals.map((meal, index) => (
              <MealCard 
                key={meal.id} 
                meal={meal} 
                index={index} 
                onAddToCart={handleAddToCart}
                quantity={quantity[meal.id] || 1}
                updateQuantity={updateQuantity}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-white rounded-xl shadow-sm">
            <p className="text-lg text-gray-600">No meals found in this category</p>
            <button 
              onClick={() => setSelectedCategory('all')}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              View All Dishes
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

// Enhanced Meal Card Component
const MealCard = ({ meal, index, onAddToCart, quantity, updateQuantity, isSpecial = false }) => {
  const [isFavorite, setIsFavorite] = useState(false);
  const [reviews, setReviews] = useState([]);
  const [reviewsLoading, setReviewsLoading] = useState(true);

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setReviewsLoading(true);
        const response = await mealApi.getReviews(meal.id);
        setReviews(response.data?.reviews || []);
      } catch (error) {
        console.error("Error fetching reviews:", error);
      } finally {
        setReviewsLoading(false);
      }
    };
    fetchReviews();
  }, [meal.id]);

  const averageRating = reviews.length > 0 
    ? reviews.reduce((acc, review) => acc + review.rating, 0) / reviews.length 
    : 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow ${
        isSpecial ? 'border-2 border-yellow-400' : 'border border-gray-200'
      }`}
    >
      {/* Meal Image */}
      <div className="relative">
        <img 
          src={meal.imageUrl || '/default-meal.jpg'} 
          alt={meal.name}
          className="w-full h-56 object-cover"
          onError={(e) => {
            e.target.src = '/default-meal.jpg';
          }}
        />
        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className={`absolute top-3 right-3 p-2 rounded-full ${isFavorite ? 'text-red-500' : 'text-white bg-black/30'}`}
        >
          <FiHeart className={isFavorite ? 'fill-current' : ''} />
        </button>
        {isSpecial && (
          <div className="absolute top-3 left-3 bg-yellow-400 text-yellow-800 px-3 py-1 rounded-full text-sm font-bold">
            Special
          </div>
        )}
      </div>

      {/* Meal Details */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <h3 className="text-xl font-bold text-gray-800">{meal.name}</h3>
          <span className="text-lg font-bold text-green-600">Rs. {meal.price.toFixed(2)}</span>
        </div>

        <p className="text-gray-600 mb-4 line-clamp-2">{meal.description}</p>

        {/* Nutrition Info */}
        <div className="flex flex-wrap gap-2 mb-4">
          {meal.calories && (
            <span className="text-xs bg-gray-100 px-2 py-1 rounded">
              {meal.calories} cal
            </span>
          )}
          {meal.category && (
            <span className="text-xs bg-gray-100 px-2 py-1 rounded capitalize">
              {meal.category.replace('-', ' ')}
            </span>
          )}
          {meal.isVegetarian && (
            <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
              Vegetarian
            </span>
          )}
        </div>

        {/* Reviews */}
        <div className="flex items-center mb-4">
          <StarRating rating={averageRating} />
          <span className="text-sm text-gray-500 ml-2">
            ({reviews.length} {reviews.length === 1 ? 'review' : 'reviews'})
          </span>
        </div>

        {/* Quantity Selector and Add to Cart */}
        <div className="flex items-center justify-between">
          <div className="flex items-center border rounded-lg overflow-hidden">
            <button 
              onClick={() => updateQuantity(meal.id, quantity - 1)}
              className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
            >
              -
            </button>
            <span className="px-3">{quantity}</span>
            <button 
              onClick={() => updateQuantity(meal.id, quantity + 1)}
              className="px-3 py-1 bg-gray-100 hover:bg-gray-200"
            >
              +
            </button>
          </div>
          <button
            onClick={() => onAddToCart(meal)}
            className="flex items-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
          >
            <FiShoppingCart className="mr-2" />
            Add to Cart
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Menu;