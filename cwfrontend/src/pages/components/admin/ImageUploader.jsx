import React, { useState, useCallback } from 'react';
import { FiUpload, FiX } from 'react-icons/fi';

const ImageUploader = ({
  initialImage = null,
  onChange,
  accept = 'image/*',
  maxSize = 2, // MB
  className = ''
}) => {
  const [preview, setPreview] = useState(initialImage);
  const [error, setError] = useState('');

  const handleFileChange = useCallback((e) => {
    const file = e.target.files[0];
    
    if (!file) return;

    // Validate file size
    if (file.size > maxSize * 1024 * 1024) {
      setError(`File size must be less than ${maxSize}MB`);
      return;
    }

    // Validate file type
    if (!file.type.match('image.*')) {
      setError('Only image files are allowed');
      return;
    }

    setError('');

    // Create preview
    const reader = new FileReader();
    reader.onload = (event) => {
      setPreview(event.target.result);
      onChange(file);
    };
    reader.readAsDataURL(file);
  }, [maxSize, onChange]);

  const removeImage = () => {
    setPreview(null);
    onChange(null);
  };

  return (
    <div className={`space-y-2 ${className}`}>
      <div className="relative border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-4 flex flex-col items-center justify-center">
        {preview ? (
          <>
            <img 
              src={preview} 
              alt="Preview" 
              className="max-h-48 rounded-md object-contain"
            />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
            >
              <FiX size={16} />
            </button>
          </>
        ) : (
          <>
            <FiUpload className="text-gray-400 text-2xl mb-2" />
            <p className="text-sm text-gray-500 dark:text-gray-400 text-center">
              Drag & drop image here, or click to select
            </p>
            <input
              type="file"
              accept={accept}
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </>
        )}
      </div>

      {error && (
        <p className="text-sm text-red-500">{error}</p>
      )}

      <p className="text-xs text-gray-500 dark:text-gray-400">
        Supported formats: JPG, PNG, WEBP. Max size: {maxSize}MB
      </p>
    </div>
  );
};

export default ImageUploader;