const express = require("express");
const cors = require("cors");
const dotenv =require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

connectDB();

app.use(cors());
app.use(express.json());

app.use("/auth",require("./routes/authRoutes"));
app.use("/product",require("./routes/productRoutes"));
app.use("/orders", require("./routes/orderRoutes"));
app.use("/cart", require("./routes/cartRoutes"));
app.use("/checkout", require("./routes/checkoutRoutes"));
app.use("/wishlist", require("./routes/wishlistRoutes"));
app.use("/user", require("./routes/userRoutes"));
app.use("/address", require("./routes/addressRoutes"));
app.use("/review", require("./routes/reviewRoutes"));

app.listen(process.env.PORT,()=>{
    console.log("PORT is running",process.env.PORT);
});


