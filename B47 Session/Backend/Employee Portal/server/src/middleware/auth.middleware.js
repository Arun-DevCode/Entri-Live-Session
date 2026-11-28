// middlewares/auth.js
const jwt = require("jsonwebtoken");
const User = require("../models/user.model");
const UserRole = require("../models/userRole.model");

// Verify the JWT and attach the user to req.user
const authenticate = async (req, res, next) => {
  try {
    const header = req.headers.authorization;

    if (!header || !header.startsWith("Bearer ")) {
      return res
        .status(401)
        .json({ success: false, message: "No token provided" });
    }

    const token = header.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");
    if (!user) {
      return res
        .status(401)
        .json({ success: false, message: "User not found" });
    }

    req.user = user;
    return next();
  } catch (err) {
    return res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

// Check that the user has the given permission through one of their roles
const authorize =
  (...requiredPermissions) =>
  async (req, res, next) => {
    try {
      const assignments = await UserRole.find({ user: req.user._id })
        .populate("authorizedRole", "permissions")
        .lean();

      const userPermissions = new Set(
        assignments.flatMap((a) => a.authorizedRole?.permissions || []),
      );

      const allowed = requiredPermissions.every((p) => userPermissions.has(p));
      if (!allowed) {
        return res.status(403).json({ success: false, message: "Forbidden" });
      }

      req.userPermissions = [...userPermissions];
      return next();
    } catch (err) {
      return res
        .status(500)
        .json({ success: false, message: "Internal server error" });
    }
  };

module.exports = { authenticate, authorize };
