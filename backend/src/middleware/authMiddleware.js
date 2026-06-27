const jwt = require("jsonwebtoken");

const auth = async( req, res , next)=>{
    try{
        console.log(req.headers.authorization);

        const token = req.headers.authorization.split(" ")[1];

        console.log(token);

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );
        
        console.log(decoded);

        req.user = decoded;

        req.user.role;

        console.log(req.user);

        next();
    }catch(error){
        console.log(error.message);
        
        res.status(401).json({
            sucess:false,
            message:"Invalid token"
        });
    }
};

module.exports= auth;

