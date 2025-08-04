import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { toast } from 'react-hot-toast';
import { FiEdit, FiTrash2, FiPlus, FiSearch } from 'react-icons/fi';
import MealForm from '../pages/components/admin/MealForm';

const ManageMeals = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentMeal, setCurrentMeal] = useState(null);

  useEffect(() => {
    if (user?.role === 'admin') {
      fetchMeals();
    } else {
      navigate('/unauthorized');
    }
  }, [user]);

  const fetchMeals = async () => {
    try {
      setLoading(true);
      const res = await axios.get('/api/admin/meals');
      const mealsData = Array.isArray(res.data) ? res.data : [];
      setMeals(mealsData);
    } catch (error) {
      toast.error('Failed to load meals');
      console.error('Fetch error:', error);
      setMeals([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this meal?')) {
      try {
        await axios.delete(`/api/admin/meals/${id}`);
        setMeals(prevMeals => prevMeals.filter(meal => meal.id !== id));
        toast.success('Meal deleted successfully');
      } catch (error) {
        toast.error('Failed to delete meal');
        console.error('Delete error:', error);
      }
    }
  };

  const filteredMeals = Array.isArray(meals) 
    ? meals.filter(meal =>
        meal.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        meal.description?.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  return (
    <div className="container mx-auto px-4 py-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-700">
          Manage Meals
        </h1>
        <button
          onClick={() => {
            setCurrentMeal(null);
            setIsFormOpen(true);
          }}
          className="flex items-center gap-2 bg-teal-500 hover:bg-teal-600 text-white px-4 py-2 rounded-lg transition-colors"
        >
          <FiPlus /> Add New Meal
        </button>
      </div>

      {/* Search and Filter Bar */}
      <div className="mb-6 flex gap-4">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-3 text-gray-500" />
          <input
            type="text"
            placeholder="Search meals..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 pr-4 py-2 w-full border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-300 focus:border-transparent bg-white"
          />
        </div>
      </div>

      {/* Meal Form Modal */}
      {isFormOpen && (
        <MealForm
          meal={currentMeal}
          onClose={() => setIsFormOpen(false)}
          onSave={(newMeal) => {
            if (currentMeal) {
              setMeals(meals.map(m => m.id === currentMeal.id ? newMeal : m));
            } else {
              setMeals([...meals, newMeal]);
            }
            setIsFormOpen(false);
          }}
        />
      )}

      {/* Meals Table */}
      {loading ? (
        <div className="text-center py-12 text-gray-600">Loading meals...</div>
      ) : (
        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Image</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Name</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Description</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Price</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-600 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-medium text-gray-600 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredMeals.length > 0 ? (
                filteredMeals.map((meal) => (
                  <tr key={meal.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      {meal.imageUrl && (
                        <img
                          src={meal.imageUrl}
                          alt={meal.name}
                          className="h-12 w-12 object-cover rounded-md"
                        />
                      )}
                    </td>
                    <td className="px-6 py-4 font-medium text-gray-700">
                      {meal.name}
                    </td>
                    <td className="px-6 py-4 text-gray-600 max-w-xs truncate">
                      {meal.description}
                    </td>
                    <td className="px-6 py-4 text-gray-700">${meal.price.toFixed(2)}</td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-medium ${
                          meal.isActive
                            ? 'bg-teal-100 text-teal-800'
                            : 'bg-rose-100 text-rose-800'
                        }`}
                      >
                        {meal.isActive ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right">
                      <button
                        onClick={() => {
                          setCurrentMeal(meal);
                          setIsFormOpen(true);
                        }}
                        className="mr-3 text-teal-600 hover:text-teal-800 transition-colors"
                        title="Edit"
                      >
                        <FiEdit size={18} />
                      </button>
                      <button
                        onClick={() => handleDelete(meal.id)}
                        className="text-rose-600 hover:text-rose-800 transition-colors"
                        title="Delete"
                      >
                        <FiTrash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                    {meals.length === 0 ? 'No meals available' : 'No meals match your search'}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageMeals;