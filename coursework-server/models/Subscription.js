// models/Subscription.js
const Subscription = sequelize.define('Subscription', {
  planType: { 
    type: DataTypes.ENUM('weekly', 'monthly'), 
    allowNull: false 
  },
  startDate: { 
    type: DataTypes.DATE, 
    allowNull: false 
  },
  endDate: { 
    type: DataTypes.DATE, 
    allowNull: false 
  }
}, {
  tableName: "subscriptions",
  timestamps: true,
});

