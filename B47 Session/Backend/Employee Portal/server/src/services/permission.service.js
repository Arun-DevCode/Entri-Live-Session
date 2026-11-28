const mongoose = require("mongoose");
const PermissionModel = require("../models/permission");

const httpError = (status, message) =>
  Object.assign(new Error(message), { status });

const assertValidId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, "Invalid permission id");
  }
};

// Turn Mongo duplicate-key errors into a clean 409
const handleDuplicate = (err) => {
  if (err.code === 11000) {
    throw httpError(409, "Permission code already exists");
  }
  throw err;
};

const createPermission = async ({ code, createdBy }) => {
  if (!code) throw httpError(400, "code is required");
  if (!createdBy) throw httpError(400, "createdBy is required");

  try {
    return await PermissionModel.create({ code, createdBy });
  } catch (err) {
    handleDuplicate(err);
  }
};

const getPermissions = async ({ page = 1, limit = 10 } = {}) => {
  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const [data, total] = await Promise.all([
    PermissionModel.find()
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    PermissionModel.countDocuments(),
  ]);

  return {
    data,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  };
};

const getPermissionById = async (id) => {
  assertValidId(id);
  const permission = await PermissionModel.findById(id);
  if (!permission) throw httpError(404, "Permission not found");
  return permission;
};

const updatePermission = async (id, { code }) => {
  assertValidId(id);
  if (!code) throw httpError(400, "code is required");

  try {
    const permission = await PermissionModel.findByIdAndUpdate(
      id,
      { code },
      { new: true, runValidators: true },
    );
    if (!permission) throw httpError(404, "Permission not found");
    return permission;
  } catch (err) {
    handleDuplicate(err);
  }
};

const deletePermission = async (id) => {
  assertValidId(id);
  const permission = await PermissionModel.findByIdAndDelete(id);
  if (!permission) throw httpError(404, "Permission not found");
  return permission;
};

module.exports = {
  createPermission,
  getPermissions,
  getPermissionById,
  updatePermission,
  deletePermission,
};
