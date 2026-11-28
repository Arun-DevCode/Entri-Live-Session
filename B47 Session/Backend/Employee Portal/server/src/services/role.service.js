const mongoose = require("mongoose");
const RoleModel = require("../models/role");

const httpError = (status, message) =>
  Object.assign(new Error(message), { status });

const assertValidId = (id) => {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, "Invalid role id");
  }
};

// Turn Mongo duplicate-key errors into a clean 409
const handleDuplicate = (err) => {
  if (err.code === 11000) {
    throw httpError(409, "Role already exists");
  }
  throw err;
};

const createRole = async ({ role, createdBy }) => {
  if (!role) throw httpError(400, "role is required");
  if (!createdBy) throw httpError(400, "createdBy is required");

  try {
    return await RoleModel.create({ role, createdBy });
  } catch (err) {
    handleDuplicate(err);
  }
};

const getRoles = async ({ page = 1, limit = 10 } = {}) => {
  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const [data, total] = await Promise.all([
    RoleModel.find()
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    RoleModel.countDocuments(),
  ]);

  return {
    data,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  };
};

const getRoleById = async (id) => {
  assertValidId(id);
  const role = await RoleModel.findById(id);
  if (!role) throw httpError(404, "Role not found");
  return role;
};

const updateRole = async (id, { role }) => {
  assertValidId(id);
  if (!role) throw httpError(400, "role is required");

  try {
    const updated = await RoleModel.findByIdAndUpdate(
      id,
      { role },
      { new: true, runValidators: true },
    );
    if (!updated) throw httpError(404, "Role not found");
    return updated;
  } catch (err) {
    handleDuplicate(err);
  }
};

const deleteRole = async (id) => {
  assertValidId(id);
  const role = await RoleModel.findByIdAndDelete(id);
  if (!role) throw httpError(404, "Role not found");
  return role;
};

module.exports = {
  createRole,
  getRoles,
  getRoleById,
  updateRole,
  deleteRole,
};
