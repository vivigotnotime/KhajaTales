import { useState } from 'react';
import { mealApi } from '../api/api';
import toast from 'react-hot-toast';
import MealForm from './components/admin/MealForm';

const MealPlan = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [generatedPlan, setGeneratedPlan] = useState(null);
  const [preferences, setPreferences] = useState({
    diet: 'vegetarian',
    allergies: [],
    calories: 2000,
    duration: 7,
  });

  const handleSubmit = async (mealData) => {
    try {
      setIsSubmitting(true);
      
      const response = await mealApi.createMealPlan({
        ...preferences,
        meals: [mealData]
      });
      
      if (response?.success) {
        setGeneratedPlan(response.plan);
        setStep(2);
        toast.success('Meal added to plan successfully!');
      } else {
        toast.error(response?.message || 'Failed to add meal to plan');
      }
    } catch (error) {
      console.error('Meal plan error:', error);
      toast.error(error.message || 'Something went wrong');
    } finally {
      setIsSubmitting(false);
    }
  };

  const updatePreferences = (newData) => {
    setPreferences(prev => ({ ...prev, ...newData }));
  };

  return (
    <div className="min-h-screen pt-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        {/* Progress indicator */}
        <div className="flex justify-center mb-8">
          <div className="flex items-center">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 1 ? 'bg-green-500 text-white' : 'bg-gray-200'
            }`}>
              1
            </div>
            <div className={`w-16 h-1 ${step > 1 ? 'bg-green-500' : 'bg-gray-200'}`} />
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              step === 2 ? 'bg-green-500 text-white' : 'bg-gray-200'
            }`}>
              2
            </div>
          </div>
        </div>

        {/* Step Content */}
        {step === 1 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Create New Meal</h2>
            <MealForm 
              onSave={(mealData) => {
                handleSubmit(mealData);
                setStep(2);
              }}
              onClose={() => setStep(1)}
            />
          </div>
        )}

        {step === 2 && generatedPlan && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Meal Plan Created</h2>
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700">Your Meal:</h3>
              <div className="border p-4 rounded-lg border-gray-200">
                <h4 className="font-medium text-gray-800">{generatedPlan.meals[0].name}</h4>
                <p className="text-gray-600">{generatedPlan.meals[0].description}</p>
                <p className="text-green-600">${generatedPlan.meals[0].price}</p>
              </div>
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
              >
                Add Another Meal
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MealPlan;