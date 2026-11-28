const express = require("express");
const controller = require("../controller/permission.controller");

const router = express.Router();

router.post("/", controller.createPermission);
router.get("/", controller.getPermissions);
router.get("/:id", controller.getPermissionById);
router.put("/:id", controller.updatePermission);
router.delete("/:id", controller.deletePermission);

module.exports = router;
