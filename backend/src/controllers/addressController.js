const Address = require("../models/addressSchema");

const addAddress = async (req,res)=>{
    try{
        const {fullName, phone, addressLine1, addressLine2, city, state, pincode, country,}= req.body;

        const address = await Address.create({
            user: req.user._id,
            fullName,
            phone,
            addressLine1,
            addressLine2,
            city,
            state,
            pincode,
            country,
        });

        res.status(201).json({
            success:true,
            message:"Address added successfully",
            address,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const getAddress = async (req,res)=>{
    try{
        const addresses = await Address.find({
            user: req.user._id,
        });

        res.status(200).json({
            success:true,
            count: addresses.length,
            addresses,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const updateAddress = async (req,res)=>{
    try{
        const address = await Address.findOne({
            _id: req.params.addressId,
            user: req.user._id,
        });

        if(!address){
            return res.status(404).json({
                success:false,
                message:"Address not found",
            });
        }

        const {fullName, phone, addressLine1, addressLine2, city, state, pincode, country,} = req.body;

        address.fullName = fullName || address.fullName;
        address.phone = phone || address.phone;
        address.addressLine1 = addressLine1 || address.addressLine1;
        address.addressLine2 = addressLine2 || address.addressLine2;
        address.city = city || address.city;
        address.state = state || address.state;
        address.pincode = pincode || address.pincode;
        address.country = country || address.country;

        await address.save();

        res.status(200).json({
            success:true,
            message:"Address updated successfully",
            address,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const deleteAddress = async (req,res)=>{
    try{
        const address = await Address.findOne({
            _id: req.params.addressId,
            user: req.user._id,
        });

        if(!address){
            return res.status(404).json({
                success:false,
                message:"Address not found",
            });
        }

        await address.deleteOne();

        res.status(200).json({
            success:true,
            message:"Address deleted successfully",
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

const setDefaultAddress = async (req,res)=>{
    try{
        await Address.updateMany(
            {user: req.user._id},
            {isDefault:false}
        );

        const address = await Address.findOneAndUpdate(
            {
                _id: req.params.addressId,
                user: req.user._id,
            },
            {
                isDefault: true,
            },
            {
                new:true,
            }
        );

        if(!address){
            return res.status(404).json({
                success:false,
                message:"Address not found",
            });
        }

        res.status(200).json({
            success:true,
            message:"Default address updated",
            address,
        });
    }catch(error){
        res.status(500).json({
            success:false,
            error:error.message,
        });
    }
};

module.exports = {addAddress, getAddress, updateAddress, deleteAddress, setDefaultAddress};