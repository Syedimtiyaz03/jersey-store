const Review = require("../models/reviewSchema");
const Order = require("../models/orderSchema");
const Product = require("../models/productSchema");

const updateProductRating = async (productId) => {

    const reviews = await Review.find({
        product: productId,
    });

    const totalRating = reviews.reduce(
        (sum, review) => sum + review.rating,
        0
    );

    const averageRating =
        reviews.length > 0
            ? totalRating / reviews.length
            : 0;

    await Product.findByIdAndUpdate(
        productId,
        {
            averageRating,
            numReviews: reviews.length,
        },
        {
            returnDocument: "after",
        }
    );
};

const addReview = async (req,res)=>{
    try{
        const {rating, comment} = req.body;
        const {productId} = req.params;

        const product = await Product.findById(productId);

        if(!product){
            return res.status(404).json({
                success:false,
                message:"Product not found",
            });
        }

        const order = await Order.findOne({
            user: req.user._id,
            "products.product":productId,
        });

        if(!order){
            return res.status(404).json({
                success:false,
                message:"You can only review products you have purchased",
            });
        }

        const existingReview = await Review.findOne({
            user: req.user._id,
            product: productId,
        });

        if(existingReview){
            return res.status(400).json({
                success:false,
                message:" You have already reviewed this product.",
            });
        }

        const review = await Review.create({
            user: req.user._id,
            product: productId,
            rating,
            comment,
        });

        await updateProductRating(productId);

        res.status(201).json({
            success:true,
            message:"Review added successfully",
            review,
        });

    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const getReviews = async (req, res)=>{
    try{
        const reviews = await Review.find({
            product: req.params.productId,
        }).populate(
            "user",
            "name"
        );

        res.status(200).json({
            success:true,
            count:reviews.length,
            reviews,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,   
        });
    }
};

const updateReview = async (req, res)=>{
    try{
        const { rating, comment } = req.body;

        const review = await Review.findById(req.params.reviewId);

        if(!review){
            return res.status(404).json({
                success:false,
                message:"Review not found",
            });
        }

        if(review.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"You can only update your own review.",
            });
        }

        review.rating = rating;
        review.comment = comment;

        await review.save();

        await updateProductRating(review.product);
        
        res.status(200).json({
            success:true,
            message:"Review updated successfully",
            review,
        }); 
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const deleteReview = async (req, res)=>{
    try{
        const review = await Review.findById(req.params.reviewId);

        if(!review){
            return res.status(404).json({
                success:false,
                message:"Review not found",
            });
        }

        if(review.user.toString() !== req.user._id.toString()){
            return res.status(403).json({
                success:false,
                message:"You can only delete your own review.",
            });
        }
        
        const productId = review.product;

        await review.deleteOne();

        await updateProductRating(productId);

        res.status(200).json({
            success:true,
            message:"Review deleted successfully",
        });

    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

module.exports = {addReview, getReviews, updateReview, deleteReview};   

