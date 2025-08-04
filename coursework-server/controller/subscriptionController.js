
// controllers/subscriptionController.js
const createSubscription = async (req, res) => {
  const { userId, planType } = req.body;
  const startDate = new Date();
  const endDate = new Date();
  endDate.setDate(startDate.getDate() + (planType === 'weekly' ? 7 : 30));

  await Subscription.create({ 
    userId, planType, startDate, endDate 
  });
  res.json({ success: true });
};