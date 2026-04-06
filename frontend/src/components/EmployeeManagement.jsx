import React, { useEffect, useState } from "react";
import EmployeeTable from "./EmployeeTable";
import { GetAllEmployees } from "../api";
import AddEmployee from "./AddEmployee";
import EditEmployee from "./EditEmployee";
import { ToastContainer } from "react-toastify";

function EmployeeManagement() {
  const [showModal, setShowModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [editEmployee, setEditEmployee] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);
  const [search, setSearch] = useState("");

  const [employeeData, setEmployeeData] = useState({
    employee: [],
    pagination: {
      totalEmployee: 0,
      currentPage: 1,
      totalPages: 1,
      pageSize: 5,
    },
  });

  const fetchEmployee = async (search = "", page = 1, limit = 5) => {
    const { data } = await GetAllEmployees(search, page, limit);
    setEmployeeData(data);
  };

  useEffect(() => {
    fetchEmployee(search, currentPage, 5);
  }, [currentPage, search]);

  return (
    <div className="d-flex justify-content-center p-4">
      <div style={{
        width: "85%",
        background: "#fff",
        padding: "25px",
        borderRadius: "15px",
        boxShadow: "0 5px 20px rgba(0,0,0,0.08)"
      }}>

        <h1 style={{ textAlign: "center", fontWeight: "700", marginBottom: "25px" }}>
          Employee Management 
        </h1>

        <div className="d-flex justify-content-between mb-4">

          <button
            onClick={() => setShowModal(true)}
            style={{
              background: "#ff2e8a",
              color: "#fff",
              border: "none",
              padding: "8px 18px",
              borderRadius: "10px"
            }}
          >
            + Add Employee
          </button>

          <input
            type="text"
            placeholder="Search Employees..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            style={{
              width: "50%",
              padding: "8px 12px",
              borderRadius: "10px",
              border: "1px solid #ddd"
            }}
          />
        </div>

        <EmployeeTable
          employees={employeeData.employee}
          pagination={employeeData.pagination}
          setCurrentPage={setCurrentPage}
          fetchEmployee={fetchEmployee}
          setEditEmployee={setEditEmployee}
          setShowEditModal={setShowEditModal}
        />

        <AddEmployee
          showModal={showModal}
          setShowModal={setShowModal}
          fetchEmployee={fetchEmployee}
          setCurrentPage={setCurrentPage}
        />

        <EditEmployee
          showEditModal={showEditModal}
          setShowEditModal={setShowEditModal}
          editEmployee={editEmployee}
          fetchEmployee={fetchEmployee}
        />

        <ToastContainer />
      </div>
    </div>
  );
}

export default EmployeeManagement;