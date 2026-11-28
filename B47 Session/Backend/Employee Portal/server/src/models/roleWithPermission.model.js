const mongoose = require("mongoose");

const rolePermissionSchema = new mongoose.Schema(
  {
    role: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Role",
      required: true,
    },
    permissions: {
      type: [mongoose.Schema.Types.ObjectId],
      required: true,
    },
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

// A permission can be assigned to a role only once
rolePermissionSchema.index({ role: 1, permission: 1 }, { unique: true });

const RolePermissionModel = mongoose.model(
  "rolepermission",
  rolePermissionSchema,
  "rolepermissions",
);

module.exports = RolePermissionModel;
