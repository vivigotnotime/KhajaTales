// src/components/StarRating.jsx
import React, { useState } from 'react';

const StarRating = ({ 
  rating = 0, 
  onRate = null, 
  size = 'md',
  editable = false 
}) => {
  const [hoverRating, setHoverRating] = useState(0);
  
  // Define size classes
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl'
  };

  const handleClick = (selectedRating) => {
    if (editable && onRate) {
      onRate(selectedRating);
    }
  };

  const handleMouseEnter = (selectedRating) => {
    if (editable) {
      setHoverRating(selectedRating);
    }
  };

  const handleMouseLeave = () => {
    if (editable) {
      setHoverRating(0);
    }
  };

  // Determine which rating to display (hover state or actual rating)
  const displayRating = editable ? hoverRating || rating : rating;

  return (
    <div className={`flex items-center ${sizeClasses[size] || sizeClasses.md}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`cursor-pointer ${
            star <= displayRating ? 'text-yellow-400' : 'text-gray-300'
          } ${editable ? 'hover:scale-110 transition-transform' : ''}`}
          onClick={() => handleClick(star)}
          onMouseEnter={() => handleMouseEnter(star)}
          onMouseLeave={handleMouseLeave}
          aria-label={`Rate ${star} out of 5`}
        >
          {star <= displayRating ? '★' : '☆'}
        </span>
      ))}
      
      {/* Optional rating text display */}
      {!editable && (
        <span className="ml-2 text-sm text-gray-600 dark:text-gray-400">
          ({rating.toFixed(1)})
        </span>
      )}
    </div>
  );
};

export default StarRating;