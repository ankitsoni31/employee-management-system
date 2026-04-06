import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GetEmployeeById } from "../api";

function EmployeeDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [employee, setEmployee] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const res = await GetEmployeeById(id);
      if (res.success) {
        setEmployee(res.data);
      }
    };

    fetchData();
  }, [id]);

  if (!employee) {
    return <h3 style={{ textAlign: "center" }}>Loading...</h3>;
  }

  return (
    <div
      className="d-flex justify-content-center align-items-center vh-100"
      style={{ background: "#f5f6fa" }}
    >
      <div
        style={{
          width: "350px",
          background: "#fff",
          padding: "25px",
          borderRadius: "20px",
          textAlign: "center",
        }}
      >
        {/* PROFILE IMAGE */}
        <div style={{ marginBottom: "15px" }}>
          <img
            src={
              employee.profileImage ||
              "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
            }
            alt="profile"
            style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              objectFit: "cover",
              border: "4px solid #ff2e8a",
            }}
          />
        </div>

        {/* NAME */}
        <h3 style={{ marginBottom: "5px" }}>{employee.name}</h3>
        <p style={{ color: "gray", marginBottom: "15px" }}>
          {employee.department}
        </p>

        {/* DETAILS */}
        <div style={{ textAlign: "left", marginTop: "15px" }}>
          <p><b>Email:</b> {employee.email}</p>
          <p><b>Phone:</b> {employee.phone}</p>
          <p><b>Salary:</b> ₹{employee.salary}</p>
        </div>

        {/* BUTTON */}
        <button
          onClick={() => navigate("/employee")}
          style={{
            marginTop: "20px",
            width: "100%",
            background: "#ff2e8a",
            color: "#fff",
            border: "none",
            padding: "10px",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          ⬅ Back
        </button>
      </div>
    </div>
  );
}

export default EmployeeDetails;