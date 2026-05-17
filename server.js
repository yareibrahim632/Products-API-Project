const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();


// CONNECT DATABASE
connectDB();


// MIDDLEWARES
app.use(cors());
app.use(express.json());


// ROUTES
app.use("/api/products", require("./routes/productRoutes"));


// SERVER
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});