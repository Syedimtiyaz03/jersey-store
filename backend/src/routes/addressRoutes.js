const express = require("express");
const router = express.Router();

const auth = require("../middleware/authMiddleware");

const {addAddress, getAddress, updateAddress, deleteAddress, setDefaultAddress} = require("../controllers/addressController");

router.post("/add", auth, addAddress);
router.get("/get", auth, getAddress);
router.put("/update/:addressId", auth, updateAddress);
router.delete("/delete/:addressId", auth, deleteAddress);
router.put("/default/:addressId", auth, setDefaultAddress);

module.exports = router;