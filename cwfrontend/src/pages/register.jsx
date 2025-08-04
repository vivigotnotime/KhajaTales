import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { userApi } from "../api/api";
import { motion } from "framer-motion";

function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.username || !formData.email || !formData.password) {
      return toast.error("Please fill in all fields");
    }

    setLoading(true);
    
    try {
      const formDataObj = new FormData();
      formDataObj.append("username", formData.username);
      formDataObj.append("email", formData.email);
      formDataObj.append("password", formData.password);

      const response = await userApi.create(formDataObj);
      
      if (response?.success) {
        toast.success(response.message);
        setFormData({ username: "", email: "", password: "" });
        setTimeout(() => navigate("/login"), 1500);
      } else {
        toast.error(response?.message || "Registration failed");
      }
    } catch (error) {
      console.error("Registration error:", error);
      toast.error(error.message || "Something went wrong during registration");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen flex items-center justify-center px-6 bg-[var(--bg-main)]"
    >
      <motion.form
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        onSubmit={handleSubmit}
        className="p-8 rounded-md shadow-lg w-full max-w-md"
        style={{ 
          backgroundColor: 'var(--card-bg)',
          border: '1px solid var(--accent-light)'
        }}
      >
        <h2 className="text-2xl font-bold mb-6 text-center text-[var(--accent-dark)]">Create an Account</h2>

        <div className="space-y-4">
          <div>
            <input
              type="text"
              name="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Username"
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2"
              style={{
                borderColor: 'var(--accent-light)',
                focusRing: 'var(--accent)'
              }}
              required
            />
          </div>

          <div>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Email"
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2"
              style={{
                borderColor: 'var(--accent-light)',
                focusRing: 'var(--accent)'
              }}
              required
            />
          </div>

          <div>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Password"
              className="w-full p-3 border rounded-md focus:outline-none focus:ring-2"
              style={{
                borderColor: 'var(--accent-light)',
                focusRing: 'var(--accent)'
              }}
              required
            />
          </div>
        </div>

        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="w-full p-3 rounded-md font-semibold text-white mt-6 transition-all"
          style={{ 
            backgroundColor: 'var(--accent)',
            boxShadow: '0 4px 6px rgba(136, 183, 181, 0.3)'
          }}
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white inline mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Registering...
            </>
          ) : 'Register'}
        </motion.button>

        <div className="mt-4 text-center space-y-2">
          <p className="text-sm text-[var(--text-main)]">
            Already have an account?{" "}
            <Link 
              to="/login" 
              className="font-semibold hover:underline text-[var(--accent)]"
            >
              Login here
            </Link>
          </p>
          <p className="text-sm">
            <Link 
              to="/" 
              className="text-[var(--accent-dark)] hover:underline"
            >
              ← Back to Home
            </Link>
          </p>
        </div>
      </motion.form>
    </motion.div>
  );
}

export default Register;