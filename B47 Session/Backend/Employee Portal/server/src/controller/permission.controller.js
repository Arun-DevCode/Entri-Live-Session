const permissionService = require("../services/permission.service");

const sendError = (res, err) => {
  const status = err.status || 500;
  const message = status === 500 ? "Internal server error" : err.message;
  if (status === 500) console.error(err);
  return res.status(status).json({ success: false, message });
};

const createPermission = async (req, res) => {
  try {
    const permission = await permissionService.createPermission({
      code: req.body.code,
      // Prefer the logged-in user (set by your auth middleware)
      createdBy: req.user?._id || req.body.createdBy,
    });
    res.status(201).json({ success: true, data: permission });
  } catch (err) {
    sendError(res, err);
  }
};

const getPermissions = async (req, res) => {
  try {
    const result = await permissionService.getPermissions(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    sendError(res, err);
  }
};

const getPermissionById = async (req, res) => {
  try {
    const permission = await permissionService.getPermissionById(req.params.id);
    res.status(200).json({ success: true, data: permission });
  } catch (err) {
    sendError(res, err);
  }
};

const updatePermission = async (req, res) => {
  try {
    const permission = await permissionService.updatePermission(
      req.params.id,
      req.body,
    );
    res.status(200).json({ success: true, data: permission });
  } catch (err) {
    sendError(res, err);
  }
};

const deletePermission = async (req, res) => {
  try {
    await permissionService.deletePermission(req.params.id);
    res.status(200).json({ success: true, message: "Permission deleted" });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = {
  createPermission,
  getPermissions,
  getPermissionById,
  updatePermission,
  deletePermission,
};
