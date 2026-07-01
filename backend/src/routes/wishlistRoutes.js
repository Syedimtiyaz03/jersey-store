const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const{addWishlist, getWishlist, removeWishlist} = require("../controllers/wishlistController");

router.post("/add", auth, addWishlist);
router.get("/get", auth, getWishlist);
router.delete("/remove/:productId", auth, removeWishlist);

module.exports = router;