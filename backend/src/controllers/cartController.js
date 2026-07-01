const Cart = require("../models/cartSchema");

const addToCart = async (req, res)=>{
    try{
        const {product, quantity, size} = req.body;

        let cart = await Cart.findOne({
            user:req.user._id,
        });

        if(!cart){
            cart = await Cart.create({
                user:req.user._id,
                products:[
                    {
                        product,
                        quantity,
                        size,
                    },
                ],
            });
        }else{
            const existingProduct = cart.products.find(
                (item)=> item.product.toString()=== product && item.size === size
            );

            if(existingProduct){
                existingProduct.quantity+=Number(quantity);
            }else{
                cart.products.push({
                    product,
                    quantity,
                    size
                });
            }
            await cart.save();
        }

        res.status(200).json({
            success:true,
            cart,
        });

    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const getCart = async (req, res)=>{
    try{
        const cart = await Cart.findOne({
            user: req.user._id,
        }).populate(
            "products.product",
            "name price image brand",
        );

        res.status(200).json({
            success:true,
            cart,
        })
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const updateCart = async (req, res)=>{
    try{
        const {quantity, size} = req.body;

        const cart = await Cart.findOne({
            user: req.user._id,
        });

        if(!cart){
            return res.status(404).json({
                success:false,
                message:" Cart not found",
            });
        }

        const item = cart.products.find(
            (product)=> product.product.toString() === req.params.productId
        );

        if(!item){
            return res.status(404).json({
                success:false,
                message:"Cart item not found"
                });
        }

        if (quantity){
            item.quantity = quantity;
        }

        if (size){
            item.size = size;
        }

        await cart.save();

        res.status(200).json({
            success:true,
            cart,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const removeFromCart = async (req, res)=>{
    try{
        const cart =  await Cart.findOne({
            user: req.user._id,
        });

        if(!cart){
            return res.status(404).json({
                success: false,
                message:"Cart not found",
            });
        }

        cart.products = cart.products.filter(
            (item)=> item.product.toString()!== req.params.productId
        );

        await cart.save();

        res.status(201).json({
            success:true,
            message:"Product removed from cart",
            cart,
        });

    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};


module.exports = {addToCart, getCart, updateCart, removeFromCart};
