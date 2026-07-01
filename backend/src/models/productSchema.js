const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
    {
        name:{
            type:String,
            required:true
        },
        price:{
            type:String,
            required:true
        },
        
        sizes:[{
            size: {
            type:String,
            enum:["S","L","M","XL","XXL"],
            },

            stock:{
                type:Number,
                default:0
            }
        }],
        image:{
            type:String,
            required:true
        },
        brand:{
            type:String,
            required:true
        },
        createdBy:{
            type: mongoose.Schema.Types.ObjectId,
            ref:"User",
            required: true
        },
        averageRating:{
            type:Number,
            default:0,
        },
        numReviews:{
            type:Number,
            default:0,
        },
    },
    {
        timeStamps: true,   
    }
);

module.exports = mongoose.model("Product",productSchema);

