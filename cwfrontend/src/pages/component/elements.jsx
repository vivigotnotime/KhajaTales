import React from 'react'

export function Buttons({label, onClick, className = "", disabled = false, type = "button"}) {
  return (
    <button 
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`px-4 py-2 rounded-md font-medium transition-colors ${className}`}
    >
      {label}
    </button>
  )
}

export function TextFields({text, onChange, placeholder, name, type = "text", required = false}) {
  return (
    <div className="mb-4">
      <input
        type={type}
        name={name}
        value={text}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        className="w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  )
}

export function Labels({text, htmlFor}) {
  return (
    <label htmlFor={htmlFor} className="block text-sm font-medium mb-2">
      {text}
    </label>
  )
}
