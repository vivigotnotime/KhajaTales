const User = require("../models/User");
const bcrypt = require("bcrypt");

require("dotenv").config();
const jwt = require("jsonwebtoken");

const createUsers =  async(req, res) => {
    console.log(req.body)
    console.log( req.files?.length ? req.files[0].path : null)
    try{
        const { username, email, password} = req.body;
        if ( !username || !email || !password) {
            return res.json({ success: false, message:"please provide all fields"})
        };
        const profile=req.files?.length ? req.files[0].path : null;

        const userExist = await User.findOne({ where: { username: username }})
        if (userExist){
            return res.json({ message: "user already exist use different username " });
        }
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        const newUser = await User.create ({username, email, password: hashedPassword, profile });
        res.json({success: true, newUser: newUser});
    } catch (error) {
        res.json({ message: "cannot create", error: error});
    }
    };
const updateUsers = async (req, res) => {
  try {
    const userId = req.user.id; // Get ID from auth token
    const userExist = await User.findByPk(userId);
    
    if (!userExist) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    const { username, email, phone, address } = req.body;
    const profile = req.files?.length ? req.files[0].path : userExist.profile;

    const updateData = {};
    if (username) updateData.username = username;
    if (email) updateData.email = email;
    if (phone) updateData.phone = phone;
    if (address) updateData.address = address;
    if (profile) updateData.profile = profile;

    await User.update(updateData, { where: { id: userId } });
    const updatedUser = await User.findByPk(userId, {
      attributes: { exclude: ['password'] }
    });

    res.status(200).json({
      success: true,
      message: "User updated successfully",
      user: updatedUser,
      token: jwt.sign(
        { id: updatedUser.id, email: updatedUser.email, role: updatedUser.role },
        process.env.JWT_TOKEN,
        { expiresIn: '72h' }
      )
    });
  } catch (error) {
    console.error('Error updating user:', error);
    res.status(400).json({
      success: false,
      error: error.message || "Error updating user"
    });
  }
};
const loginUser = async (req, res) => {
    console.log(req.body)
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ where: { email }});
        if (!user) {
            return res.status(404).jscon({ success: false, message: 'User not found'});
        } 
        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch) {
            return res.status(401).json({ success: false, message: 'Invalid credentials'});
        }
        const token = jwt.sign(
            { id: user.id, email:user.email, role:user.role },
            process.env.JWT_TOKEN,
            { expiresIn: '72h'}
        );
        return res.status(200).json({success: true, message: 'Login successful', token, user: {
            id: user.id,
            username: user.username,
            email: user.email
        }
    });
    } catch (error) {
        res.json({ message:"error",error: error });
    }
};
const getallUsers = async (req, res) => {
    console.log(req.headers.authorization)
    try {
        const users = await User.findAll();
        res.json({success : true, users: users });
    } catch (error) {
        res.status(500).json({ error: "Error fetching users"});
    }
};
const findUserById = async (req, res) => {
        try {
            const userExist = await User.findOne ({ where: { id : userId } });
            if (userExist) {
                res.json({ userExist })
            } else {
                res.json({ message: "User not found!" })
            }
        } catch (error) {

        }
    };
const deleteUsers = async (req, res) => {
    const userId = req.params.id;
    try {
        const userExist = User.findByPk(userId);
        if (userExist) {
            console.log("user exist")
            await User.destroy(
                {where: { id: userId} }
            );
            res.status(201).json({sucess:true, message:"user deleted"});
        }
        else {
            res.json({message:"user donot exist"})
    } 
}catch (error) {
        res.status(400).json({ error: error});
    }
};

module.exports={
    createUsers,
    updateUsers,
    deleteUsers,
    getallUsers,
    findUserById,
    loginUser
};
