const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const { addReview, getReviews, updateReview, deleteReview} = require("../controllers/reviewController");

router.post("/add/:productId", auth, addReview);
router.get("/:productId", getReviews);
router.put("/update/:reviewId", auth, updateReview);
router.delete("/delete/:reviewId", auth, deleteReview);

module.exports = router;
