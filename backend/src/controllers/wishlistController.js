const Wishlist = require("../models/wishlistSchema");

const addWishlist = async (req, res)=>{
    try{
        const {productId} = req.body;

        let wishlist = await Wishlist.findOne({
            user: req.user._id,
        });

        if (!wishlist){
            wishlist = await Wishlist.create({
                user:req.user._id,
                products:[productId],
            });
        }else{
            const exists = wishlist.products.some(
                (id)=> id.toString() === productId
            );

            if(exists){
                return res.status(400).json({
                    success:false,
                    message:"Product already exists in wishlist",
                });
            }

            wishlist.products.push(productId);

            await wishlist.save();
        }

        res.status(200).json({
            success:true,
            message:"Product added to wishlist",
            wishlist,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const getWishlist = async (req, res)=>{
    try{
        const wishlist = await Wishlist.findOne({
            user:req.user._id,
        }).populate(
            "products",
            "name price image brand sizes",
        );

        if(!wishlist){
            return res.status(404).json({
                success:false,
                message:"Wishlist is empty",
            });
        }

        res.status(200).json({
            success:true,
            wishlist,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const removeWishlist = async (req, res)=>{
    try{
        const wishlist = await Wishlist.findOne({
            user:req.user._id,
        });

        if(!wishlist){
            return res.status(404).json({
                success:false,
                message:"Wishlist not found",
            });
        }

        wishlist.products = wishlist.products.filter(
            (id) => id.toString() !== req.params.productId
        );

        await wishlist.save();

        res.status(200).json({
            success:true,
            message:"Product removed from wishlist",
            wishlist,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

module.exports = {addWishlist, getWishlist, removeWishlist};
