const mongoose = require('mongoose')

const Schema = mongoose.Schema;

const EmployeeSchema = new Schema({
    name:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    phone:{
        type:String,
        required:true
    },
    department:{
        type:String,
        required:true
    },
    profileImage:{
        type:String,
    },
    salary:{
        type:String,
        required:true
    },
    createdAt:{
        type:Date,
        default: new Date()
    },
    undatedAt:{
        type:Date,
        default: new Date()
    },
})

const employeeModel = mongoose.model('employees',EmployeeSchema)
module.exports = employeeModel;