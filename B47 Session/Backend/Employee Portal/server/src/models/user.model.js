const mongoose = require("mongoose");

//* Create: Users Schema
const Account = mongoose.Schema(
  {
    name: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      unique: true,
    },
    password: {
      type: String,
      require: true,
    },
  },
  { timestamps: true },
);

// Create Model
const UserModel = mongoose.model("User", Account, "users");

module.exports = UserModel;
