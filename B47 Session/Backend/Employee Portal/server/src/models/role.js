const mongoose = require("mongoose");

// Role Schema
const UserRole = mongoose.Schema(
  {
    role: {
      type: String,
      require: true,
      unique: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      require: true,
      unique: true,
      ref: "User",
    },
  },
  { timestamps: true },
);

const RoleModel = mongoose.model("Role", UserRole, "roles");

module.exports = RoleModel;
