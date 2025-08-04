// routes/AdminRoute.js
const express = require("express").Router();
const { createAdmin, loginAdmin, getAdminProfile } = require('../controller/adminController');
const authGuard = require("../middleware/authguard");
const AdminMiddleware = require("../middleware/isAdmin");
const fileUpload = require("../middleware/multer");

// Public routes
express.post("/create", fileUpload("profile"), createAdmin);
express.post("/login", loginAdmin);

// Protected routes
express.get("/profile", authGuard, AdminMiddleware, getAdminProfile);

module.exports = express;