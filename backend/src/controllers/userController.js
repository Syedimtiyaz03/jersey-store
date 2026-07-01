const User = require("../models/UserSchema");

const getProfile = async (req,res)=>{
    try{
        const user = await User.findById(req.user._id).select("-password");

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found",
            });
        }

        res.status(200).json({
            success:true,
            user,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const updateProfile = async (req,res)=>{
    try{
        const {name, email} = req.body;

        const user = await User.findById(req.user._id);

        if(!user){
            return res.status(404).json({
                success:false,
                message:"User not found",
            });
        }

        if (name)user.name =name;

        if (email)user.email =email;

        await user.save();

        res.status(200).json({
            success:true,
            message:"Profile updated successfully",
            user,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

module.exports ={ getProfile,updateProfile };