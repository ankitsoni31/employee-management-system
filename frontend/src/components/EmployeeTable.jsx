import React from "react";
import { Link } from "react-router-dom";
import { DeleteEmployee } from "../api";

function EmployeeTable({
  employees,
  pagination,
  setCurrentPage,
  fetchEmployee,
  setEditEmployee,
  setShowEditModal,
}) {
  const headers = ["Name", "Email", "Phone", "Department", "Actions"];
  const { currentPage, totalPages } = pagination;

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("Delete this employee?")) return;

    try {
      const res = await DeleteEmployee(id);
      if (res.success) {
        fetchEmployee("", currentPage, 5);
      }
    } catch (err) {
      console.log(err);
    }
  };

  // EDIT
  const handleEdit = (emp) => {
    setEditEmployee(emp);
    setShowEditModal(true);
  };

  const TableRow = ({ employee }) => {
    return (
      <tr
        style={{ transition: "0.2s" }}
        onMouseEnter={(e) =>
          (e.currentTarget.style.background = "#f5f3ff") // light purple hover
        }
        onMouseLeave={(e) =>
          (e.currentTarget.style.background = "")
        }
      >
        <td>
          {/* ✅ PURPLE NAME LINK */}
          <Link
            to={`/employee/${employee._id}`}
            style={{
              color: "#6f42c1",
              textDecoration: "none",
              fontWeight: "600",
              letterSpacing: "0.3px",
              transition: "0.2s",
            }}
            onMouseEnter={(e) =>
              (e.target.style.color = "#5a32a3")
            }
            onMouseLeave={(e) =>
              (e.target.style.color = "#6f42c1")
            }
          >
            {employee.name}
          </Link>
        </td>

        <td>{employee.email}</td>
        <td>{employee.phone}</td>
        <td>{employee.department}</td>

        <td>
          {/* ✏ EDIT */}
          <i
            className="bi bi-pencil-fill"
            role="button"
            onClick={() => handleEdit(employee)}
            style={{
              color: "#6f42c1",
              cursor: "pointer",
              marginRight: "12px",
              fontSize: "18px",
              transition: "0.2s",
            }}
            onMouseEnter={(e) =>
              (e.target.style.color = "#5a32a3")
            }
            onMouseLeave={(e) =>
              (e.target.style.color = "#6f42c1")
            }
          ></i>

          {/* 🗑 DELETE */}
          <i
            className="bi bi-trash-fill"
            role="button"
            onClick={() => handleDelete(employee._id)}
            style={{
              color: "red",
              cursor: "pointer",
              fontSize: "18px",
              transition: "0.2s",
            }}
            onMouseEnter={(e) =>
              (e.target.style.color = "#b91c1c")
            }
            onMouseLeave={(e) =>
              (e.target.style.color = "red")
            }
          ></i>
        </td>
      </tr>
    );
  };

  const pageNumbers = Array.from(
    { length: totalPages || 1 },
    (_, index) => index + 1
  );

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
    }
  };

  const handlePreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  const handlePagination = (page) => {
    setCurrentPage(page);
  };

  return (
    <>
      {/* TABLE */}
      <table
        className="table"
        style={{
          borderRadius: "12px",
          overflow: "hidden",
          background: "#fff",
        }}
      >
        <thead style={{ background: "#f9fafb" }}>
          <tr>
            {headers.map((header, i) => (
              <th key={i} style={{ fontWeight: "600" }}>
                {header}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {employees?.map((emp) => (
            <TableRow key={emp._id} employee={emp} />
          ))}
        </tbody>
      </table>

      {/* PAGINATION */}
      <div className="d-flex justify-content-between align-items-center my-3">

        <span
          style={{
            background: "#6f42c1",
            color: "#fff",
            padding: "6px 12px",
            borderRadius: "8px",
            fontSize: "14px",
          }}
        >
          page {currentPage} of {totalPages}
        </span>

        <div>
          <button
            onClick={handlePreviousPage}
            disabled={currentPage === 1}
            style={{
              border: "1px solid #6f42c1",
              background: "#fff",
              color: "#6f42c1",
              padding: "5px 12px",
              borderRadius: "8px",
              marginRight: "5px",
            }}
          >
            Previous
          </button>

          {pageNumbers.map((page) => (
            <button
              key={page}
              onClick={() => handlePagination(page)}
              style={{
                border: "1px solid #6f42c1",
                padding: "5px 10px",
                margin: "0 3px",
                borderRadius: "8px",
                background: currentPage === page ? "#6f42c1" : "#fff",
                color: currentPage === page ? "#fff" : "#6f42c1",
              }}
            >
              {page}
            </button>
          ))}

          <button
            onClick={handleNextPage}
            disabled={currentPage === totalPages}
            style={{
              border: "1px solid #6f42c1",
              background: "#fff",
              color: "#6f42c1",
              padding: "5px 12px",
              borderRadius: "8px",
              marginLeft: "5px",
            }}
          >
            Next
          </button>
        </div>
      </div>
    </>
  );
}

export default EmployeeTable;