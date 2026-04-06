const employeeModel = require("../models/employeeModel");


// ✅ CREATE EMPLOYEE
const createEmployee = async (req, res) => {
  try {
    const body = req.body;
    body.profileImage = req.file ? req.file.path : null;

    const emp = new employeeModel(body);
    await emp.save();

    res.status(201).json({
      message: "Employee created",
      success: true,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: err,
    });
  }
};


// ✅ UPDATE EMPLOYEE
const updateEmployeeById = async (req, res) => {
  try {
    const { name, email, phone, department, salary } = req.body;
    const { id } = req.params;

    let update = {
      name,
      email,
      phone,
      department,
      salary,
      updatedAt: new Date(),
    };

    // ✅ FIXED
    if (req.file) {
      update.profileImage = req.file.path;
    }

    const updatedEmployee = await employeeModel.findByIdAndUpdate(
      id,
      update,
      { new: true }
    );

    if (!updatedEmployee) {
      return res.status(404).json({
        message: "Employee not found",
      });
    }

    res.status(200).json({
      message: "Employee updated",
      success: true,
      data: updatedEmployee,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: err,
    });
  }
};


// ✅ GET ALL EMPLOYEES (PAGINATION FIXED)
const getAllEmployee = async (req, res) => {
  try {
    let { page, limit, search } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 5;

    const skip = (page - 1) * limit;

    let searchCriteria = {};

    if (search) {
      searchCriteria = {
        name: {
          $regex: search,
          $options: "i",
        },
      };
    }

    const totalEmployee = await employeeModel.countDocuments(searchCriteria);

    // ✅ MAIN FIX HERE
    const emp = await employeeModel
      .find(searchCriteria)
      .skip(skip)                 // ✅ pagination working
      .limit(Number(limit))       // ✅ only 5 records
      .sort({ updatedAt: -1 });

    const totalPages = Math.ceil(totalEmployee / limit);

    res.status(200).json({
      message: "All Employee",
      success: true,
      data: {
        employee: emp,
        pagination: {
          totalEmployee,
          currentPage: page,
          totalPages,
          pageSize: limit,
        },
      },
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: err,
    });
  }
};


// ✅ GET EMPLOYEE BY ID
const getEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    const emp = await employeeModel.findById(id);

    res.status(200).json({
      message: "Get Employee Details",
      success: true,
      data: emp,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: err,
    });
  }
};


// ✅ DELETE EMPLOYEE
const deleteEmployeeById = async (req, res) => {
  try {
    const { id } = req.params;

    await employeeModel.findByIdAndDelete(id);

    res.status(200).json({
      message: "Employee Deleted",
      success: true,
    });
  } catch (err) {
    res.status(500).json({
      message: "Internal server error",
      success: false,
      error: err,
    });
  }
};


module.exports = {
  createEmployee,
  getAllEmployee,
  getEmployeeById,
  deleteEmployeeById,
  updateEmployeeById,
};