import React, { useState, useEffect } from "react";
import { UpdateEmployee } from "../api";

function EditEmployee({ showEditModal, setShowEditModal, editEmployee, fetchEmployee }) {
  const [form, setForm] = useState({});

  useEffect(() => {
    if (editEmployee) setForm(editEmployee);
  }, [editEmployee]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    const res = await UpdateEmployee(editEmployee._id, form);

    if (res.success) {
      alert("Updated");
      setShowEditModal(false);
      fetchEmployee();
    }
  };

  if (!showEditModal) return null;

  return (
    <div className="modal d-block" style={{ background: "rgba(0,0,0,0.3)" }}>
      <div className="modal-dialog">
        <div
          className="modal-content"
          style={{
            borderRadius: "15px",
            padding: "20px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.1)"
          }}
        >

          {/*TITLE */}
          <h4 style={{ textAlign: "center", fontWeight: "600", marginBottom: "15px" }}>
            Edit Employee
          </h4>

          {/* INPUTS */}
          <input
            name="name"
            value={form.name || ""}
            onChange={handleChange}
            className="form-control mb-2"
            style={{ borderRadius: "10px" }}
          />

          <input
            name="email"
            value={form.email || ""}
            onChange={handleChange}
            className="form-control mb-2"
            style={{ borderRadius: "10px" }}
          />

          <input
            name="phone"
            value={form.phone || ""}
            onChange={handleChange}
            className="form-control mb-2"
            style={{ borderRadius: "10px" }}
          />

          <input
            name="department"
            value={form.department || ""}
            onChange={handleChange}
            className="form-control mb-2"
            style={{ borderRadius: "10px" }}
          />

          <input
            name="salary"
            value={form.salary || ""}
            onChange={handleChange}
            className="form-control mb-3"
            style={{ borderRadius: "10px" }}
          />

          {/* BUTTONS */}
          <button
            onClick={handleSubmit}
            style={{
              width: "100%",
              background: "#ff2e8a",
              color: "#fff",
              border: "none",
              padding: "10px",
              borderRadius: "10px",
              fontWeight: "500",
              marginBottom: "10px",
              transition: "0.2s"
            }}
            onMouseEnter={(e) => (e.target.style.background = "#e02679")}
            onMouseLeave={(e) => (e.target.style.background = "#ff2e8a")}
          >
            Update Employee
          </button>

          <button
            onClick={() => setShowEditModal(false)}
            style={{
              width: "100%",
              background: "#6366f1",
              color: "#fff",
              border: "none",
              padding: "10px",
              borderRadius: "10px",
              fontWeight: "500",
              transition: "0.2s"
            }}
            onMouseEnter={(e) => (e.target.style.background = "#4f46e5")}
            onMouseLeave={(e) => (e.target.style.background = "#6366f1")}
          >
            Cancel
          </button>

        </div>
      </div>
    </div>
  );
}

export default EditEmployee;