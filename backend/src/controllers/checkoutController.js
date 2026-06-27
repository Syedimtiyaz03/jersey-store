const Cart = require("../models/cartSchema");
const Product = require("../models/productSchema");
const Order = require("../models/orderSchema");

const checkout = async (req, res)=>{
    try{
        const cart = await Cart.findOne({
            user: req.user._id,
        }).populate("products.product");

        if(!cart || cart.products.length === 0){
            return res.status(404).json({
                sucess:false,
                message:"Cart is empty",
            });
        }
        
        let totalAmount = 0;

        for(const item of cart.products){
            const product = item.product;

            const selectedSize = product.sizes.find(
                (size)=> size.size === item.size
            );

            if(!selectedSize){
                return res.status(400).json({
                    sucess:false,
                    message:`${product.name} - Size ${item.size} not available`,
                });
            }
            
            if(selectedSize.stock < item.quantity){
                return res.status(400).json({
                    sucess:false,
                    message: `${product.name} has only ${selectedSize.stock} items left in size ${item.size}`,
                });
            }
            totalAmount += Number(product.price) * item.quantity;
        }

        const order = await Order.create({
            user: req.user._id,
            products:cart.products.map((item)=>({
                product: item.product._id,
                quantity: item.quantity,
                size: item.size,
            })),
            totalAmount,
            orderStatus:"Pending",
        });

        for(const item of cart.products){

            const product = await Product.findById(item.product._id);

            const selectedSize = product.sizes.find(
                (size)=> size.size === item.size
            );

            selectedSize.stock -= item.quantity;
            
            await product.save();
        }

        cart.products =[];

        await cart.save();

        res.status(201).json({
            sucess:true,
            message:"Order placed sucessfully",
            order,
        });

    }catch(error){
        res.status(500).json({
            sucess:false,
            error:error.message,
        });
    }
};

module.exports = { checkout };