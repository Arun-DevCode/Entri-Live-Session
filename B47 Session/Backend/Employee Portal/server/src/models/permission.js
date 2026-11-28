const mongoose = require("mongoose");

// Role Schema
const Permissions = mongoose.Schema(
  {
    code: {
      type: String,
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

const PermissionModel = mongoose.model(
  "Permission",
  Permissions,
  "permissions",
);

module.exports = PermissionModel;
