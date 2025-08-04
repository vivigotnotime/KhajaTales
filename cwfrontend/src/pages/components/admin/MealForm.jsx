import React, { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-hot-toast';

const MealForm = ({ meal, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: meal?.name || '',
    description: meal?.description || '',
    price: meal?.price || '',
    category: meal?.category || 'main',
    calories: meal?.calories || '',
    isActive: meal?.isActive ?? true,
    image: null
  });

  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const formPayload = new FormData();
      formPayload.append('name', formData.name);
      formPayload.append('description', formData.description);
      formPayload.append('price', formData.price);
      formPayload.append('category', formData.category);
      formPayload.append('calories', formData.calories);
      formPayload.append('isActive', formData.isActive);
      if (formData.image) {
        formPayload.append('image', formData.image);
      }

      const url = meal 
        ? `/api/admin/meals/${meal.id}`
        : '/api/admin/meals';
      const method = meal ? 'put' : 'post';

      const res = await axios[method](url, formPayload);
      onSave(res.data);
      toast.success(`Meal ${meal ? 'updated' : 'created'} successfully`);
    } catch (error) {
      toast.error(`Failed to ${meal ? 'update' : 'create'} meal`);
      console.error('Form error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-md">
        <h2 className="text-xl font-bold mb-4 dark:text-white">
          {meal ? 'Edit Meal' : 'Add New Meal'}
        </h2>
        
        <form onSubmit={handleSubmit}>
          {/* Form fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="mt-1 block w-full border rounded-md shadow-sm focus:ring-green-500 focus:border-green-500"
              />
            </div>

            {/* Add other fields (description, price, etc.) similarly */}

            <div className="flex items-center">
              <input
                type="checkbox"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
                className="h-4 w-4 text-green-600 focus:ring-green-500 border-gray-300 rounded"
              />
              <label className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                Active
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                Meal Image
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
              />
            </div>
          </div>

          <div className="mt-6 flex justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-md text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 disabled:bg-green-400"
            >
              {isLoading ? 'Saving...' : 'Save Meal'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MealForm;