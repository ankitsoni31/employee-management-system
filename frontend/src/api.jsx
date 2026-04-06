const BASE_URL = "http://localhost:8080";

// GET
export const GetAllEmployees = async (search = "", page = 1, limit = 5) => {
  const res = await fetch(
    `${BASE_URL}/api/employees?search=${search}&page=${page}&limit=${limit}`
  );
  return res.json();
};

// CREATE
export const CreateEmployee = async (empObj) => {
  const formData = new FormData();
  for (const key in empObj) {
    formData.append(key, empObj[key]);
  }

  const res = await fetch(`${BASE_URL}/api/employees`, {
    method: "POST",
    body: formData,
  });

  return res.json();
};

// UPDATE
export const UpdateEmployee = async (id, empObj) => {
  const formData = new FormData();
  for (const key in empObj) {
    formData.append(key, empObj[key]);
  }

  const res = await fetch(`${BASE_URL}/api/employees/${id}`, {
    method: "PUT",
    body: formData,
  });

  return res.json();
};

// DELETE
export const DeleteEmployee = async (id) => {
  const res = await fetch(`${BASE_URL}/api/employees/${id}`, {
    method: "DELETE",
  });

  return res.json();
};

// GET BY ID
export const GetEmployeeById = async (id) => {
  const res = await fetch(`${BASE_URL}/api/employees/${id}`);
  return res.json();
};