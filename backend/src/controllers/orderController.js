const Order = require ("../models/orderSchema");

const createOrder = async (req, res)=>{
    try{
        console.log("USER:", req.user);
        console.log("BODY:", req.body);

        const order = await Order.create({
            ...req.body,
            user:req.user._id,
        });

        res.status(201).json({
            sucess:true,
            order,
        });
    }catch(error){
        res.status(500).json({
            sucess:false,
            error:error.message,
        });
    }
};


const getOrders = async(req, res)=>{
    try{
        const orders = await Order.aggregate([
            {
                $lookup:{
                    from:"users",
                    localField:"user",
                    foreignField:"_id",
                    as:"user"
                },
            },
            {
                $unwind:"$user",
            },
            {
                $lookup:{
                    from:"products",
                    localField:"products.product",
                    foreignField:"_id",
                    as:"productDetails",
                },
            },
            {
                $project:{
                    totalAmount:1,
                    orderStatus:1,
                    createdAt:1,

                    user:{
                        name:"$user.name",
                        email:"$user.email",
                        mobile:"$user.mobile",
                    },

                    products:"$productDetails",
                },
            },
        ]);

        res.status(201).json({
            sucess:true,
            orders,
        });
    }catch(error){
        res.status(500).json({
            sucess:false,
            error:error.message,
        });
    }
};

module.exports ={createOrder, getOrders};