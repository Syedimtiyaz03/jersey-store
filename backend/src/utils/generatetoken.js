const jwt = require("jsonwebtoken");

const generateToken = async (User)=>{
    const {name, age, email, mobile, _id, role}=User;

    return jwt.sign({name, age, email, mobile, _id, role}, process.env.JWT_SECRET, {expiresIn:"7d"});

};

module.exports={generateToken};