const mongoose = require("mongoose")

// Role Schema
const UserRole = mongoose.schema({
    role : {
        type : String
        require : true
        unique : true
    },
    userId : {
        type : mongoose.schema.type.ObjectId,
        require : true
        unique : true
        ref : "User"
    }
},{timestamps:true})

const RoleModel = mongoose.model("Role", UserRole, "roles")

module.exports = RoleModel