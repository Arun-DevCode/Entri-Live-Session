const mongoose = require("mongoose");
const RolePermissionModel = require("../models/roleWithPermission.model");
const RoleModel = require("../models/role");
const PermissionModel = require("../models/permission");

const httpError = (status, message) =>
  Object.assign(new Error(message), { status });

const assertValidId = (id, label = "id") => {
  if (!mongoose.isValidObjectId(id)) {
    throw httpError(400, `Invalid ${label}`);
  }
};

const handleDuplicate = (err) => {
  if (err.code === 11000) {
    throw httpError(409, "This permission is already assigned to the role");
  }
  throw err;
};

const assertRoleAndPermissionExist = async (role, permission) => {
  const [roleDoc, permissionDoc] = await Promise.all([
    RoleModel.exists({ _id: role }),
    PermissionModel.exists({ _id: permission }),
  ]);
  if (!roleDoc) throw httpError(404, "Role not found");
  if (!permissionDoc) throw httpError(404, "Permission not found");
};

const populateFields = [
  { path: "role", select: "role" },
  { path: "permission", select: "code" },
];

const assignPermission = async ({ role, permissions, createdBy }) => {
  if (!role) throw httpError(400, "role is required");
  if (!permissions) throw httpError(400, "permission is required");
  if (!createdBy) throw httpError(400, "createdBy is required");
  assertValidId(role, "role id");
  assertValidId(permissions, "permission id");

  await assertRoleAndPermissionExist(role, permission);

  try {
    const doc = await RolePermissionModel.create({
      role,
      permission,
      createdBy,
    });
    return await doc.populate(populateFields);
  } catch (err) {
    handleDuplicate(err);
  }
};

const getRolePermissions = async ({ role, page = 1, limit = 10 } = {}) => {
  const pageNum = Math.max(parseInt(page, 10) || 1, 1);
  const limitNum = Math.min(Math.max(parseInt(limit, 10) || 10, 1), 100);

  const filter = {};
  if (role) {
    assertValidId(role, "role id");
    filter.role = role;
  }

  const [data, total] = await Promise.all([
    RolePermissionModel.find(filter)
      .populate(populateFields)
      .sort({ createdAt: -1 })
      .skip((pageNum - 1) * limitNum)
      .limit(limitNum),
    RolePermissionModel.countDocuments(filter),
  ]);

  return {
    data,
    total,
    page: pageNum,
    totalPages: Math.ceil(total / limitNum),
  };
};

const getRolePermissionById = async (id) => {
  assertValidId(id);
  const doc = await RolePermissionModel.findById(id).populate(populateFields);
  if (!doc) throw httpError(404, "Role permission not found");
  return doc;
};

// All permission codes for one role, e.g. ["user.create", "user.read"]
const getPermissionCodesByRole = async (roleId) => {
  assertValidId(roleId, "role id");
  const docs = await RolePermissionModel.find({ role: roleId }).populate({
    path: "permission",
    select: "code",
  });
  return docs.map((d) => d.permission.code);
};

const updateRolePermission = async (id, { role, permission }) => {
  assertValidId(id);
  if (!role && !permission) {
    throw httpError(400, "role or permission is required");
  }

  const existing = await RolePermissionModel.findById(id);
  if (!existing) throw httpError(404, "Role permission not found");

  const newRole = role || existing.role;
  const newPermission = permission || existing.permission;
  assertValidId(newRole, "role id");
  assertValidId(newPermission, "permission id");
  await assertRoleAndPermissionExist(newRole, newPermission);

  existing.role = newRole;
  existing.permission = newPermission;

  try {
    await existing.save();
    return await existing.populate(populateFields);
  } catch (err) {
    handleDuplicate(err);
  }
};

const revokePermission = async (id) => {
  assertValidId(id);
  const doc = await RolePermissionModel.findByIdAndDelete(id);
  if (!doc) throw httpError(404, "Role permission not found");
  return doc;
};

module.exports = {
  assignPermission,
  getRolePermissions,
  getRolePermissionById,
  getPermissionCodesByRole,
  updateRolePermission,
  revokePermission,
};