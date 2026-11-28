const rolePermissionService = require("../services/rolePermission.service");

const sendError = (res, err) => {
  const status = err.status || 500;
  const message = status === 500 ? "Internal server error" : err.message;
  if (status === 500) console.error(err);
  return res.status(status).json({ success: false, message });
};

const assignPermission = async (req, res) => {
  try {
    const data = await rolePermissionService.assignPermission({
      role: req.body.role,
      permissions: req.body.permissions,
      // Prefer the logged-in user (set by your auth middleware)
      createdBy: req.user?._id || req.body.createdBy,
    });
    res.status(201).json({ success: true, data });
  } catch (err) {
    sendError(res, err);
  }
};

// Supports ?role=<roleId>&page=&limit=
const getRolePermissions = async (req, res) => {
  try {
    const result = await rolePermissionService.getRolePermissions(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    sendError(res, err);
  }
};

const getRolePermissionById = async (req, res) => {
  try {
    const data = await rolePermissionService.getRolePermissionById(
      req.params.id,
    );
    res.status(200).json({ success: true, data });
  } catch (err) {
    sendError(res, err);
  }
};

const getPermissionCodesByRole = async (req, res) => {
  try {
    const data = await rolePermissionService.getPermissionCodesByRole(
      req.params.roleId,
    );
    res.status(200).json({ success: true, data });
  } catch (err) {
    sendError(res, err);
  }
};

const updateRolePermission = async (req, res) => {
  try {
    const data = await rolePermissionService.updateRolePermission(
      req.params.id,
      req.body,
    );
    res.status(200).json({ success: true, data });
  } catch (err) {
    sendError(res, err);
  }
};

const revokePermission = async (req, res) => {
  try {
    await rolePermissionService.revokePermission(req.params.id);
    res.status(200).json({ success: true, message: "Permission revoked" });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = {
  assignPermission,
  getRolePermissions,
  getRolePermissionById,
  getPermissionCodesByRole,
  updateRolePermission,
  revokePermission,
};
