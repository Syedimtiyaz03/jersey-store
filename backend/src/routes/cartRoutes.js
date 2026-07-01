const express = require("express");

const router = express.Router();

const auth = require ("../middleware/authMiddleware");

const { addToCart, getCart, updateCart, removeFromCart} = require("../controllers/cartController");

router.post("/addCart", auth, addToCart);
router.get("/getCart", auth, getCart);
router.put("/update/:productId", auth, updateCart);
router.delete("/remove/:productId", auth, removeFromCart);

module.exports = router;
