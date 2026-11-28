const express = require("express");
const controller = require("../controller/rolePermission.controller");

const router = express.Router();

router.post("/", controller.assignPermission);
router.get("/", controller.getRolePermissions);
// Keep this above "/:id" so "by-role" isn't treated as an id
router.get("/by-role/:roleId/codes", controller.getPermissionCodesByRole);
router.get("/:id", controller.getRolePermissionById);
router.put("/:id", controller.updateRolePermission);
router.delete("/:id", controller.revokePermission);

module.exports = router;

// In app.js:

