import React from 'react';
import { Navigate, Link } from 'react-router-dom';
import { isAuthenticated } from '../utils/auth';
import { motion } from 'framer-motion';

const About = () => {
  if (isAuthenticated()) {
    return <Navigate to="/" replace />;
  }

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
        <Link to="/contact" className="text-[var(--accent-dark)] hover:underline">Contact</Link>
      </div>

      <div className="max-w-3xl mx-auto text-center mb-12">
        <motion.h1 
          initial={{ y: -20 }}
          animate={{ y: 0 }}
          className="text-4xl font-bold mb-6 text-[var(--accent)]"
        >
          About KhajaTales 🌱
        </motion.h1>
        
        <div className="space-y-4">
          <motion.p 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-lg leading-relaxed"
          >
            At <span className="font-semibold text-[var(--accent-dark)]">KhajaTales</span>, we believe that food should not only nourish the body,
            but also bring comfort, joy, and a sense of cultural belonging.
          </motion.p>
          
          <motion.p
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-lg leading-relaxed"
          >
            Inspired by traditional Nepali ingredients and modern lifestyles, we deliver healthy, 
            easy-to-make meal kits that help you eat well even on your busiest days.
          </motion.p>
          
          <motion.p
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="text-lg italic text-[var(--accent-dark)]"
          >
            "Khaja for the heart, tales for the soul."
          </motion.p>
        </div>

        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          src="/assets/about-meal.jpg"
          alt="Healthy meal spread"
          className="mt-8 rounded-lg shadow-md w-full max-w-md mx-auto border-4 border-[var(--accent-light)]"
        />
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-8 text-center"
      >
        <h2 className="text-xl font-semibold mb-4">Ready to experience KhajaTales?</h2>
        <Link 
          to="/login" 
          className="inline-block px-6 py-3 rounded-lg font-medium text-white transition-all hover:scale-105 shadow-md"
          style={{ 
            backgroundColor: 'var(--accent)',
            boxShadow: '0 4px 6px rgba(136, 183, 181, 0.3)'
          }}
        >
          Login to Explore Meals
        </Link>
      </motion.div>
    </motion.div>
  );
};

export default About;