import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { isAuthenticated } from '../utils/auth';
import { Navigate } from 'react-router-dom';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (isAuthenticated()) {
    return <Navigate to="/userhome" replace />;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      toast.success('Message sent successfully!');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      toast.error('Failed to send message');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen pt-24 px-6 bg-[var(--bg-main)] text-[var(--text-main)]"
    >
      {/* Navigation Links */}
      <div className="flex justify-end gap-4 mb-8">
        <Link to="/login" className="text-[var(--accent-dark)] hover:underline">Login</Link>
        <Link to="/register" className="text-[var(--accent-dark)] hover:underline">Register</Link>
        <Link to="/" className="text-[var(--accent-dark)] hover:underline">Home</Link>
        <Link to="/about" className="text-[var(--accent-dark)] hover:underline">About</Link>
      </div>

      <div className="max-w-2xl mx-auto">
        <motion.h1 
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-3xl font-bold mb-6 text-center text-[var(--accent)]"
        >
          Contact Us 💬
        </motion.h1>
        
        <motion.form
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          onSubmit={handleSubmit}
          className="p-8 rounded-lg shadow-md"
          style={{ 
            backgroundColor: 'var(--card-bg)',
            border: '1px solid var(--accent-light)'
          }}
        >
          <div className="space-y-4">
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
            >
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full p-3 border rounded-md focus:outline-none focus:ring-2"
                style={{
                  borderColor: 'var(--accent-light)',
                  focusRing: 'var(--accent)'
                }}
                required
              />
            </motion.div>
            
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Your Email"
                className="w-full p-3 border rounded-md focus:outline-none focus:ring-2"
                style={{
                  borderColor: 'var(--accent-light)',
                  focusRing: 'var(--accent)'
                }}
                required
              />
            </motion.div>
            
            <motion.div
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Your Message"
                rows="5"
                className="w-full p-3 border rounded-md focus:outline-none focus:ring-2"
                style={{
                  borderColor: 'var(--accent-light)',
                  focusRing: 'var(--accent)'
                }}
                required
              ></textarea>
            </motion.div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className="w-full p-3 rounded-md font-semibold text-white mt-6 flex justify-center items-center gap-2 transition-all"
            style={{ 
              backgroundColor: 'var(--accent)',
              boxShadow: '0 4px 6px rgba(136, 183, 181, 0.3)'
            }}
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Sending...
              </>
            ) : 'Send Message'}
          </motion.button>
        </motion.form>
      </div>
    </motion.div>
  );
};

export default Contact;