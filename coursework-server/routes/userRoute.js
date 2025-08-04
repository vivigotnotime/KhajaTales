const express = require("express").Router();
const {createUsers, updateUsers, deleteUsers, getallUsers, findUserById, loginUser} = require('../controller/userController');
const authGuard = require("../middleware/authguard");
const AdminMiddleware = require("../middleware/isAdmin");
const fileUpload = require("../middleware/multer");

express.post("/create", fileUpload("profile"), createUsers);
express.get("/profile", authGuard, async (req, res) => {
  try {
    const user = await User.findByPk(req.user.id);
    if (!user) {
      return res.status(404).json({ success: false, message: "User not found" });
    }
    res.json({ success: true, user });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Add authGuard to update route and fix parameter
express.put("/update", authGuard, fileUpload("profile"), updateUsers);
express.get("/getuser", authGuard, AdminMiddleware, getallUsers);
express.delete("/deleteu/:id", deleteUsers);
express.get("/finduser", findUserById);
express.post("/login", loginUser);
module.exports=express;
