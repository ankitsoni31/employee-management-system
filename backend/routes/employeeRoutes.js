const {
  createEmployee,
  getAllEmployee,
  getEmployeeById,
  deleteEmployeeById,
  updateEmployeeById,
} = require("../controllers/employeeController");

const { cloudinaryFileUploader } = require("../middlewares/fileUploader");

const routes = require("express").Router();

routes.get("/", getAllEmployee);

routes.post("/", cloudinaryFileUploader.single("profileImage"), createEmployee);

// 🔥 FIXED HERE
routes.put(
  "/:id",
  cloudinaryFileUploader.single("profileImage"),
  updateEmployeeById,
);

routes.get("/:id", getEmployeeById);

routes.delete("/:id", deleteEmployeeById);

module.exports = routes;
