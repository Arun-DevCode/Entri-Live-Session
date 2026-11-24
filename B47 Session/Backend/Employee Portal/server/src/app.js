const express = require("express");
require("dotenv").config(); // Load Env Variable
const cors = require("cors")

// Import: Router
const UserRouter = require("./routers/index");
const ProductRouter = require("./routers/productRoutes");

// App Config
const app = express();

// Middleware
app.use(cors({
    origin : "http://localhost:3000",
}))
app.use(express.json()); // Body Parser

// Routers
app.use("/api/user", UserRouter);
app.use("/api/product", ProductRouter);

module.exports = app;
