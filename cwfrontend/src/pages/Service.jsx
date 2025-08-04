import React from 'react';

const Service = () => {
  return (
    <div className="min-h-screen pt-24 px-6" style={{ backgroundColor: 'var(--bg-main)', color: 'var(--text-main)' }}>
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-3xl font-bold mb-4" style={{ color: 'var(--accent)' }}>Our Services 🍽️</h1>
        <p className="text-lg leading-relaxed">
          KhajaTales offers curated meal kits, daily healthy lunch boxes, and flexible subscriptions.
          Everything is prepared fresh, with local ingredients and a modern twist!
        </p>
      </div>
    </div>
  );
};

export default Service;
