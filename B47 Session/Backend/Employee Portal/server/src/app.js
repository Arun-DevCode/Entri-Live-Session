const express = require("express");
require("dotenv").config(); // Load Env Variable
const cors = require("cors");

// Import: Router
const UserRouter = require("./routers/index");
const ProductRouter = require("./routers/productRoutes");
const PermissionRouter = require("./routers/permission.route");
const RoleRouter = require("./routers/role.route");
const RoleWithPermission = require("./routers/rolePermission.route");
const AssignUserRole = require("./routers/userRole.route");

// App Config
const app = express();

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
  }),
);
app.use(express.json()); // Body Parser

// Routers
app.use("/api/user", UserRouter);
app.use("/api/product", ProductRouter);
app.use("/api/permissions", PermissionRouter);
app.use("/api/roles", RoleRouter);
app.use("/api/role-permissions", RoleWithPermission);
// app.use("/api/assign-role", AssignUserRole);

module.exports = app;
