const Product = require("../models/productSchema");
const fs = require("fs");

const createProduct = async (req, res)=>{
    try{
        
            console.log(req.body.sizes);
            console.log(typeof req.body.sizes);
        const product = await Product.create({
            ...req.body,
            image: req.file.path,
            sizes: req.body.sizes ? JSON.parse(req.body.sizes) :[],
            createdBy: req.user._id,
        });

        res.status(201).json({
            sucess:true,
            product,
        });
    }catch(error){
        if(req.file){
            fs.unlink(req.file.path,(err)=>{
                if(err){
                    console.log("Failend to delete file",err.message);
                }
            });
        }
        res.status(500).json({
            sucess:false,
            error:error.message,
        });
    }
};


const getProducts = async (req,res)=>{
    try{
        const product = await Product.find().populate(
            "createdBy",
            "name email",
        );

        console.log(product);
        console.log(typeof product);

        res.status(201).json({
            sucess:true,
            count:product.length,
            product,
        });
    }catch(error){
        res.status(500).json({
            sucess:false,
            error:error.message,
        });
    }
};


const getProduct = async (req,res)=>{
    try{
        const product = await Product.findById(req.params.id).populate(
            "createdBy",
            "name , email",
        );

        if(!product){
            return res.status(404).json({
                sucess:false,
                message:"Product not found",
            });
        }

        res.status(200).json({
            sucess:true,
            product,
        });
    }catch(error){
        res.status(500).json({
            sucess:false,
            error:error.message
        });
    }
};


const updateProduct = async (req,res)=>{
    try{
        console.log(req.body)

        const updateData ={
            ...req.body,
        };

        if(req.file){
            updateData.image = req.file.path;
        }

        if(req.body.sizes){
            updateData.sizes = JSON.parse(req.body.sizes);
        }

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                returnDocument: "after",
                runValidators:true,
            },
        );

        if(!product){   
            res.status(404).json({
                sucess:false,
                message:"Product not found",
            });
        }

        res.status(200).json({
            sucess:true,
            product,
        });
    }catch(error){
        if(req.file){
            fs.unlink(req.file.path,(err)=>{
                                if(err){
                    console.log("Failend to delete file",err.message);
                }
            });
        }
        res.status(500).json({
            sucess:false,
            error:error.message,
        });
    }
};


const deleteProduct = async (req,res)=>{
    try{
        const product = await Product.findByIdAndDelete(
            req.params.id,
        );

        if(!product){
            return res.status(404).json({
                sucess:false,
                message:"Product not found",
            });
        }

        res.status(200).json({
            sucess:true,
            message:"Product deleted sucessfully",
        });
    }catch(error){
        res.status(500).jspn({
            sucess:false,
            error:error.message,
        });
    }
};


module.exports ={createProduct,getProducts,getProduct,updateProduct,deleteProduct};

