const bcrypt = require("bcrypt");
const user = require("../models/UserSchema");
const { generateToken } = require("../utils/generatetoken");

const register = async (req, res) => {
  try {
    const { email, password } = req.body;

    const existingUser = await user.findOne({ email});

    if (existingUser){
        return res.status(400).json({
            success:false,
            message:"User already exists"
        });
    }
    
    const hashpassword = await bcrypt.hash(password, 10);

    const User = await user.create({
      ...req.body,
      password: hashpassword,
      role: req.body.role || "user",
    });

    res.status(201).json({
      success: true,
      User,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};

const login = async(req,res)=>{

    try{
        const {email, password}= req.body;

        const existingUser = await user.findOne({email});

        if(!existingUser){
            return res.status(404).json({
                success:false,
                message:"User not found"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            existingUser.password
        );

        if(!isMatch){
            return res.status(400).json({
                success:false,
                message:"Invalid credentials"
            });
        }

       const token = generateToken(existingUser);

        res.status(200).json({
            success:true,
            message:"Login successful",
            token,
            user:{
                id:existingUser._id,
                name:existingUser.name,
                email:existingUser.email,
                mobile:existingUser.mobile,
                role:existingUser.role
            }
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message
        });
    }
};

const profile = async(req,res)=>{
    try{
        res.status(200).json({
            success:true,
            user:req.user
        });

    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message
        });
    }
};

module.exports = { register,login,profile};
