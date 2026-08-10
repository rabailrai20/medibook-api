const prisma = require('../lib/prisma')
const JWT = require('jsonwebtoken')
const bcrypt = require('bcrypt')
const authService = require("../services/authservices");
const registerUser = async (req,res) =>{
    try{
         await authService.registerUser(req.body)
        res.status(201).json({message:"Created sucessfully"})
        
    }
    catch(error){
      res.status(500).json({ message: error.message });
    }
}

const loginUser = async (req, res) => {
  try {
    const { token, user } = await authService.loginUser(req.body);

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(401).json({
      message: error.message,
    });
  }
};

module.exports = {registerUser,
                loginUser
}