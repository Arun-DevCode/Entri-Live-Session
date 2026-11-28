// routes/userRole.routes.js
const express = require("express");
const controller = require("../controller/userRole.controller");
const {authenticate,authorize} = require("../middleware/auth.middleware")

const router = express.Router();

router.use(authenticate);

router.post("/assign", authorize("MANAGE_USER_ROLES"), controller.assignRoles);
router.put(
  "/user/:userId",
  authorize("MANAGE_USER_ROLES"),
  controller.replaceUserRoles,
);
router.get(
  "/user/:userId",
  authorize("VIEW_USER_ROLES"),
  controller.getUserRoles,
);
router.get(
  "/role/:roleId",
  authorize("VIEW_USER_ROLES"),
  controller.getUsersByRole,
);
router.patch(
  "/:id",
  authorize("MANAGE_USER_ROLES"),
  controller.updateAssignment,
);
router.delete(
  "/:id",
  authorize("MANAGE_USER_ROLES"),
  controller.removeAssignment,
);
router.delete(
  "/user/:userId/role/:roleId",
  authorize("MANAGE_USER_ROLES"),
  controller.removeRoleFromUser,
);

module.exports = router;
