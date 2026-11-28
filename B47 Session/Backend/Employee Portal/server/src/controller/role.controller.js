const roleService = require("../services/role.service");

const sendError = (res, err) => {
  const status = err.status || 500;
  const message = status === 500 ? "Internal server error" : err.message;
  if (status === 500) console.error(err);
  return res.status(status).json({ success: false, message });
};

const createRole = async (req, res) => {
  try {
    const role = await roleService.createRole({
      role: req.body.role,
      // Prefer the logged-in user (set by your auth middleware)
      createdBy: req.user?._id || req.body.createdBy,
    });
    res.status(201).json({ success: true, data: role });
  } catch (err) {
    sendError(res, err);
  }
};

const getRoles = async (req, res) => {
  try {
    const result = await roleService.getRoles(req.query);
    res.status(200).json({ success: true, ...result });
  } catch (err) {
    sendError(res, err);
  }
};

const getRoleById = async (req, res) => {
  try {
    const role = await roleService.getRoleById(req.params.id);
    res.status(200).json({ success: true, data: role });
  } catch (err) {
    sendError(res, err);
  }
};

const updateRole = async (req, res) => {
  try {
    const role = await roleService.updateRole(req.params.id, req.body);
    res.status(200).json({ success: true, data: role });
  } catch (err) {
    sendError(res, err);
  }
};

const deleteRole = async (req, res) => {
  try {
    await roleService.deleteRole(req.params.id);
    res.status(200).json({ success: true, message: "Role deleted" });
  } catch (err) {
    sendError(res, err);
  }
};

module.exports = {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
};
