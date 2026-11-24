const mongoose = require("mongoose")

// Role Schema
const Permissions = mongoose.schema({
    code : {
        type : string,
        unique : true
    }
    roleId : {
            type : mongoose.schema.type.ObjectId,
            require : true
            unique : true
            ref : "Role"
        },
},{timestamps:true})

const PermissionModel = mongoose.model("Permission", Permissions,'permissions')

module.exports = PermissionModel