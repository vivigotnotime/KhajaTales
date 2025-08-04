import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';
import LoadingSpinner from './components/ui/LoadingSpinner';
import DarkModeToggle from './components/ui/DarkModeToggle';
import Nav from './components/Nav';
import Footer from './components/Footer';

const OrderHistory = () => {
  const { user } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get('/api/orders/history', {
          headers: {
            Authorization: `Bearer ${localStorage.getItem('token')}`
          }
        });
        setOrders(res.data.orders);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to fetch orders');
        console.error('Order history error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (loading) {
    return <LoadingSpinner fullPage />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[var(--bg-main)] text-[var(--text-main)]">
        <div className="text-center p-6 bg-[var(--card-bg)] rounded-lg shadow-lg">
          <h2 className="text-2xl font-bold text-red-500 mb-4">Error</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-main)]">
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="absolute top-4 right-4 z-10">
          <DarkModeToggle />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-3xl font-bold mb-8 text-[var(--accent)]">
            Order History
          </h1>
          
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl">No orders found</p>
              <p className="text-gray-500 dark:text-gray-400 mt-2">
                Your completed orders will appear here
              </p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <motion.div
                  key={order._id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="p-6 bg-[var(--card-bg)] rounded-lg shadow-sm border border-[var(--accent-light)]"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="font-semibold text-lg">Order #{order.orderNumber}</h3>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {new Date(order.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <span className="px-3 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 rounded-full text-sm">
                      {order.status}
                    </span>
                  </div>
                  
                  <div className="space-y-3">
                    {order.items.map((item) => (
                      <div key={item._id} className="flex justify-between">
                        <div>
                          <p>{item.name}</p>
                          <p className="text-sm text-[var(--text-secondary)]">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p>${item.price.toFixed(2)}</p>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-[var(--accent-light)] flex justify-between">
                    <p className="font-medium">Total</p>
                    <p className="font-bold">${order.totalAmount.toFixed(2)}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default OrderHistory;