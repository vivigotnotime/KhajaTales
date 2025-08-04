import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import DarkModeToggle from './components/ui/DarkModeToggle';
import LoadingSpinner from './components/ui/LoadingSpinner';
import defaultAvatar from '../assets/default-avatar.png';

const UserProfile = () => {
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [profileImage, setProfileImage] = useState(null);
  const [previewImage, setPreviewImage] = useState(defaultAvatar);
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    phone: '',
    address: ''
  });

  // Initialize form data when user data loads or changes
  useEffect(() => {
    if (user) {
      setFormData({
        username: user.username || '',
        email: user.email || '',
        phone: user.phone || '',
        address: user.address || ''
      });
      // Handle image URL safely
      const imageUrl = user.profile 
        ? `${import.meta.env.VITE_API_URL || ''}${user.profile}`
        : defaultAvatar;
      setPreviewImage(imageUrl);
    }
  }, [user]);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.match('image.*')) {
      toast.error('Please select a valid image file (JPEG, PNG)');
      return;
    }
    
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image size should be less than 2MB');
      return;
    }

    setProfileImage(file);
    const reader = new FileReader();
    reader.onloadend = () => {
      setPreviewImage(reader.result || defaultAvatar);
    };
    reader.readAsDataURL(file);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setIsLoading(true);
  
  try {
    const formDataObj = new FormData();
    
    // Append all fields as your backend expects them in req.body
    formDataObj.append('username', formData.username);
    formDataObj.append('email', formData.email);
    formDataObj.append('phone', formData.phone);
    formDataObj.append('address', formData.address);
    
    // Handle image upload - make sure this matches your multer configuration
    if (profileImage) {
      formDataObj.append('profile', profileImage); // This should match the field name in multer
    }

    // Debug: Show what's being sent
    for (let [key, value] of formDataObj.entries()) {
      console.log(`${key}:`, value);
    }

    const updatedUser = await updateUser(formDataObj);
    
    // Debug: Show response
    console.log('Update response:', updatedUser);

    if (!updatedUser) {
      throw new Error('No response from server');
    }

    // Update local state with the response
    setFormData({
      username: updatedUser.username,
      email: updatedUser.email,
      phone: updatedUser.phone,
      address: updatedUser.address
    });
    
    // Update image preview
    setPreviewImage(updatedUser.profile 
      ? `${import.meta.env.VITE_API_URL || ''}${updatedUser.profile}`
      : defaultAvatar
    );
    
    setIsEditing(false);
    setProfileImage(null);
    toast.success('Profile updated successfully');
  } catch (error) {
    console.error('Profile update failed:', error);
    toast.error(error.response?.data?.message || error.message || 'Failed to update profile');
  } finally {
    setIsLoading(false);
  }
};

  if (!user) {
    return <LoadingSpinner fullPage />;
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-[var(--bg-main)] text-[var(--text-main)] p-4"
    >
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <button 
              onClick={() => navigate('/uhome')}
              className="mr-4 text-[var(--accent)] hover:underline"
            >
              ← Back to Dashboard
            </button>
            <h1 className="text-3xl font-bold inline">Your Profile</h1>
          </div>
          <DarkModeToggle />
        </div>

        <div className="bg-[var(--card-bg)] rounded-lg shadow-lg p-6">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Profile Picture Section */}
            <div className="flex flex-col items-center">
              <div className="relative mb-4">
                <img
                  src={previewImage}
                  alt="Profile"
                  className="w-32 h-32 rounded-full object-cover border-4 border-[var(--accent)]"
                  onError={(e) => {
                    e.target.src = defaultAvatar;
                  }}
                />
                {isEditing && (
                  <>
                    <label className="absolute bottom-0 right-0 bg-[var(--accent)] text-white p-2 rounded-full cursor-pointer hover:bg-[var(--accent-dark)] transition-colors">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                      />
                      📷
                    </label>
                    {previewImage !== defaultAvatar && (
                      <button
                        onClick={handleResetImage}
                        className="absolute top-0 right-0 bg-red-500 text-white p-1 rounded-full hover:bg-red-600 transition-colors"
                      >
                        ×
                      </button>
                    )}
                  </>
                )}
              </div>
              <p className="text-sm text-[var(--text-secondary)]">
                Member since: {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>

            {/* Profile Information */}
            <div className="flex-1">
              {isEditing ? (
                <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block mb-2 text-[var(--text-secondary)]">Username</label>
                      <input
                        type="text"
                        name="username"
                        value={formData.username}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded bg-[var(--bg-main)] text-[var(--text-main)]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block mb-2 text-[var(--text-secondary)]">Email</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded bg-[var(--bg-main)] text-[var(--text-main)]"
                        required
                      />
                    </div>
                    <div>
                      <label className="block mb-2 text-[var(--text-secondary)]">Phone</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className="w-full p-2 border rounded bg-[var(--bg-main)] text-[var(--text-main)]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block mb-2 text-[var(--text-secondary)]">Address</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      className="w-full p-2 border rounded bg-[var(--bg-main)] text-[var(--text-main)]"
                      rows="3"
                    />
                  </div>
                  <div className="flex gap-4 pt-4">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="px-4 py-2 bg-[var(--accent)] text-white rounded disabled:opacity-50 hover:bg-[var(--accent-dark)] transition-colors"
                    >
                      {isLoading ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white inline mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Saving...
                        </>
                      ) : 'Save Changes'}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              ) : (
                <div className="space-y-6">
                  <div>
                    <h2 className="text-xl font-semibold mb-4">Account Information</h2>
                    <div className="space-y-3">
                      <div>
                        <p className="text-sm text-[var(--text-secondary)]">Username</p>
                        <p className="font-medium">{formData.username}</p>
                      </div>
                      <div>
                        <p className="text-sm text-[var(--text-secondary)]">Email</p>
                        <p className="font-medium">{formData.email}</p>
                      </div>
                      {formData.phone && (
                        <div>
                          <p className="text-sm text-[var(--text-secondary)]">Phone</p>
                          <p className="font-medium">{formData.phone}</p>
                        </div>
                      )}
                      {formData.address && (
                        <div>
                          <p className="text-sm text-[var(--text-secondary)]">Address</p>
                          <p className="font-medium">{formData.address}</p>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="pt-4">
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-[var(--accent)] text-white rounded hover:bg-[var(--accent-dark)] transition-colors"
                    >
                      Edit Profile
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default UserProfile;