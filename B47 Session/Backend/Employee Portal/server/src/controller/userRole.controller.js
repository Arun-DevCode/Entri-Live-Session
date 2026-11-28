// controllers/userRole.controller.js
const service = require("../services/userRole.service");
const { isValidObjectId } = require("mongoose");

const isValidIds = (...ids) => ids.every((id) => isValidObjectId(id));

// POST /api/user-roles/assign   body: { userId, roleIds: [] }
const assignRoles = async (req, res) => {
  try {
    const { userId, roleIds } = req.body;

    if (!userId || !Array.isArray(roleIds) || roleIds.length === 0) {
      return res.status(400).json({
        success: false,
        message: "userId and a non-empty roleIds array are required",
      });
    }
    if (!isValidIds(userId, ...roleIds)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid id provided" });
    }

    const result = await service.assignRoles({
      userId,
      roleIds,
      createdBy: req.user._id,
    });

    return res.status(201).json({ success: true, ...result });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.statusCode ? err.message : "Internal server error",
    });
  }
};

// PUT /api/user-roles/user/:userId   body: { roleIds: [] }
const replaceUserRoles = async (req, res) => {
  try {
    const { userId } = req.params;
    const { roleIds } = req.body;

    if (!Array.isArray(roleIds)) {
      return res
        .status(400)
        .json({ success: false, message: "roleIds must be an array" });
    }
    if (!isValidIds(userId, ...roleIds)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid id provided" });
    }

    const roles = await service.replaceUserRoles({
      userId,
      roleIds,
      createdBy: req.user._id,
    });

    return res.json({ success: true, data: roles });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.statusCode ? err.message : "Internal server error",
    });
  }
};

// GET /api/user-roles/user/:userId
const getUserRoles = async (req, res) => {
  try {
    const { userId } = req.params;

    if (!isValidIds(userId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid user id" });
    }

    const roles = await service.getUserRoles(userId);
    return res.json({ success: true, data: roles });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.statusCode ? err.message : "Internal server error",
    });
  }
};

// GET /api/user-roles/role/:roleId?page=1&limit=20
const getUsersByRole = async (req, res) => {
  try {
    const { roleId } = req.params;

    if (!isValidIds(roleId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid role id" });
    }

    const page = Math.max(parseInt(req.query.page) || 1, 1);
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);

    const result = await service.getUsersByRole({ roleId, page, limit });
    return res.json({ success: true, ...result });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.statusCode ? err.message : "Internal server error",
    });
  }
};

// PATCH /api/user-roles/:id   body: { roleId }
const updateAssignment = async (req, res) => {
  try {
    const { id } = req.params;
    const { roleId } = req.body;

    if (!isValidIds(id, roleId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid id provided" });
    }

    const assignment = await service.updateAssignment({
      assignmentId: id,
      roleId,
    });
    return res.json({ success: true, data: assignment });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.statusCode ? err.message : "Internal server error",
    });
  }
};

// DELETE /api/user-roles/:id
const removeAssignment = async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidIds(id)) {
      return res.status(400).json({ success: false, message: "Invalid id" });
    }

    await service.removeAssignment(id);
    return res.json({ success: true, message: "Assignment removed" });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.statusCode ? err.message : "Internal server error",
    });
  }
};

// DELETE /api/user-roles/user/:userId/role/:roleId
const removeRoleFromUser = async (req, res) => {
  try {
    const { userId, roleId } = req.params;

    if (!isValidIds(userId, roleId)) {
      return res
        .status(400)
        .json({ success: false, message: "Invalid id provided" });
    }

    await service.removeRoleFromUser({ userId, roleId });
    return res.json({ success: true, message: "Role removed from user" });
  } catch (err) {
    return res.status(err.statusCode || 500).json({
      success: false,
      message: err.statusCode ? err.message : "Internal server error",
    });
  }
};

module.exports = {
  assignRoles,
  replaceUserRoles,
  getUserRoles,
  getUsersByRole,
  updateAssignment,
  removeAssignment,
  removeRoleFromUser,
};
