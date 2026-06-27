const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const{createOrder, getOrders} = require("../controllers/orderController");

router.post("/addorder", auth, createOrder);
router.get("/allorders", auth, getOrders);

module.exports = router;
