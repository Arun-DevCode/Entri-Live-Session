const mongoose = require("mongoose");

const userRoleSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    authorizedRole: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "rolepermission",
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

// A role can be assigned to a user only once
userRoleSchema.index({ user: 1, authorizedRole: 1 }, { unique: true });

module.exports = mongoose.model("UserRole", userRoleSchema, "user_roles");
