// controllers/AdminController.js
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

const createAdmin = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    
    if (!username || !email || !password) {
      return res.status(400).json({ 
        success: false, 
        message: "Please provide all fields" 
      });
    }

    // Check if user already exists
    const userExist = await User.findOne({ where: { email } });
    if (userExist) {
      return res.status(400).json({ 
        success: false, 
        message: "User already exists" 
      });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create admin user with role 'admin'
    const newAdmin = await User.create({
      username,
      email,
      password: hashedPassword,
      role: 'admin'
    });

    // Generate token
    const token = jwt.sign(
      { id: newAdmin.id, email: newAdmin.email, role: newAdmin.role },
      process.env.JWT_TOKEN,
      { expiresIn: '72h' }
    );

    res.status(201).json({
      success: true,
      message: "Admin created successfully",
      token,
      admin: {
        id: newAdmin.id,
        username: newAdmin.username,
        email: newAdmin.email,
        role: newAdmin.role
      }
    });
  } catch (error) {
    console.error("Admin creation error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error creating admin",
      error: error.message 
    });
  }
};

// In your login controller
const loginAdmin = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // 1. Find user with admin role
    const admin = await User.findOne({ 
      where: { 
        email,
        role: 'admin' // Explicitly check for admin role
      }
    });

    if (!admin) {
      return res.status(404).json({
        success: false,
        message: 'Admin account not found'
      });
    }

    // 2. Verify password
    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid credentials'
      });
    }

    // 3. Generate token WITH role
    const token = jwt.sign(
      {
        id: admin.id,
        email: admin.email,
        role: admin.role // MUST include role
      },
      process.env.JWT_TOKEN,
      { expiresIn: '8h' }
    );

    // 4. Return response
    res.status(200).json({
      success: true,
      message: 'Admin login successful',
      token,
      admin: {
        id: admin.id,
        email: admin.email,
        role: admin.role,
        username: admin.username
      }
    });

  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({
      success: false,
      message: 'Internal server error'
    });
  }
};

const getAdminProfile = async (req, res) => {
  try {
    const admin = await User.findByPk(req.user.id, {
      attributes: { exclude: ['password'] }
    });

    if (!admin || admin.role !== 'admin') {
      return res.status(403).json({ 
        success: false, 
        message: 'Access denied' 
      });
    }

    res.status(200).json({
      success: true,
      admin
    });
  } catch (error) {
    console.error("Get admin profile error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error fetching admin profile",
      error: error.message 
    });
  }
};

module.exports = {
  createAdmin,
  loginAdmin,
  getAdminProfile
};