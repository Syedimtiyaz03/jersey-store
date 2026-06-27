const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema(
    {
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref:"User",
            required:true,
        },

        products:[
            {
                product:{
                    type:mongoose.Schema.Types.ObjectId,
                    ref:"Product",
                    required:true,
                },

                quantity:{
                    type:Number,
                    default:1,
                },

                size:{
                    type:String,
                    required:true,  
                },
            },
        ],

        totalAmount:{
            type:Number,
            required:true,
        },

        orderStatus:{
            type:String,
            enum:[
                "Pending",
                "Confirmed",
                "Shipped",
                "Delivered",
                "Cancelled",
            ],
            default:"Pending",
        },
    },
    {
        timestamps: true,
    },
);

module.exports=mongoose.model("Order", orderSchema);
