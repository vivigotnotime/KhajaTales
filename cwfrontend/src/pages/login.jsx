import { useState, useEffect } from "react"; // Added useEffect import here
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from '../contexts/AuthContext';
import toast from "react-hot-toast";
import { motion } from "framer-motion";
import { validateEmail } from "../utils/validation";

function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isAuthenticated } = useAuth();
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [loading, setLoading] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const redirectTo = location.state?.from?.pathname || '/uhome';
      navigate(redirectTo, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      return toast.error("Please enter all fields");
    }

    if (!validateEmail(formData.email)) {
      return toast.error("Please enter a valid email address");
    }

    setLoading(true);
    
    try {
      await login(formData);
      // The useEffect will handle the redirection when isAuthenticated changes
    } catch (error) {
      console.error("Login error:", error);
      toast.error(error.message || "Something went wrong");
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
        <h2 className="text-2xl font-bold mb-6 text-center text-[var(--accent-dark)]">Welcome Back 🌱</h2>
        
        <div className="mb-4">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2"
            required
          />
        </div>
        
        <div className="mb-6">
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Password"
            className="w-full p-3 border rounded-md focus:outline-none focus:ring-2"
            required
          />
        </div>
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          disabled={loading}
          className="w-full p-3 rounded-md font-semibold text-white transition-all bg-[var(--accent)]"
        >
          {loading ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white inline mr-2" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Logging in...
            </>
          ) : 'Login'}
        </motion.button>
        
        <div className="mt-4 text-center">
          <p className="text-sm text-[var(--text-main)]">
            Don't have an account? {" "}
            <Link to="/register" className="font-semibold hover:underline text-[var(--accent)]">
              Sign up here
            </Link>
          </p>
          <p className="mt-2 text-sm">
            <Link to="/" className="text-[var(--accent-dark)] hover:underline">
              ← Back to Home
            </Link>
          </p>
        </div>
      </motion.form>
    </motion.div>
  );
}

export default Login;