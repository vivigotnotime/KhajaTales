import React from 'react'

function Buttons({ label, onClick, className = "", disabled = false, type = "button" }) {
  return (
    <button 
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-md font-medium transition-colors ${className}`}
    >
      {label}
    </button>
  );
}