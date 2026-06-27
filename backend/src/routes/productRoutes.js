const express = require ("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const{createProduct,getProducts,getProduct,updateProduct,deleteProduct}= require("../controllers/productController");
const admin = require("../middleware/adminMiddleware");

router.post("/addproduct",auth,admin,upload.single("image"),createProduct);
router.get("/allproducts",getProducts);
router.get("/oneproduct/:id",getProduct);
router.put("/updateproduct/:id",auth,admin,upload.single("image"),updateProduct);
router.delete("/deleteproduct/:id",auth,admin,deleteProduct);

module.exports=router;

