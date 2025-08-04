// Subscription.jsx
const plans = [
  { id: 1, name: 'Weekly', price: 1500, mealsPerWeek: 10 },
  { id: 2, name: 'Monthly', price: 5000, mealsPerWeek: 12 }
];

const handleSubscribe = async (planId) => {
  await axios.post('/api/subscriptions', { planId });
};