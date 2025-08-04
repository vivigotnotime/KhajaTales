import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import DarkModeToggle from './components/ui/DarkModeToggle';
import Nav from './components/Nav';
import Footer from './components/Footer';

const Homepage = () => {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-main)] text-[var(--text-main)]">
      
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="absolute top-4 right-4 z-10">
          <DarkModeToggle />
        </div>

        {/* Hero Section */}
        <motion.div 
          className="text-center mb-12 pt-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl font-bold mb-6 text-[var(--accent)]">
            Welcome to KhajaTales 🌱
          </h1>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Nourish your body with traditional Nepali ingredients and modern healthy living. 
            Fresh meal kits delivered to your door!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu">
              <button 
                className="px-8 py-3 rounded-lg font-semibold text-white transition-all hover:scale-105 shadow-md hover:shadow-lg"
                style={{ 
                  backgroundColor: 'var(--accent)',
                  boxShadow: '0 4px 6px rgba(136, 183, 181, 0.3)'
                }}
              >
                Explore Menu
              </button>
            </Link>
            <Link to="/register">
              <button 
                className="px-8 py-3 rounded-lg font-semibold border-2 transition-all hover:bg-opacity-10 hover:scale-105"
                style={{ 
                  borderColor: 'var(--accent)', 
                  color: 'var(--accent)',
                  backgroundColor: 'transparent'
                }}
              >
                Get Started
              </button>
            </Link>
          </div>
        </motion.div>

        {/* Features Section */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          {/* Feature cards remain the same */}
        </motion.div>

        {/* CTA Section */}
        <motion.div 
          className="text-center py-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold mb-4 text-[var(--accent)]">
            Ready to Start Your Health Journey?
          </h2>
          <p className="text-lg mb-6">Join thousands of satisfied customers who trust KhajaTales</p>
          <Link to="/register">
            <button 
              className="px-8 py-3 rounded-lg font-semibold text-white transition-all hover:scale-105 shadow-md hover:shadow-lg"
              style={{ 
                backgroundColor: 'var(--accent)',
                boxShadow: '0 4px 6px rgba(136, 183, 181, 0.3)'
              }}
            >
              Sign Up Now
            </button>
          </Link>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  );
};

export default Homepage;