const API_URL = 'http://localhost:8080/api/employees';

export const getAllEmployees = async () => {
  const res = await fetch(API_URL);
  return res.json();
};

export const getEmployeeById = async (id) => {
  const res = await fetch(`${API_URL}/${id}`);
  return res.json();
};

export const addEmployee = async (employee) => {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employee)
  });
  return res.json();
};

export const updateEmployee = async (id, employee) => {
  const res = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(employee)
  });
  return res.json();
};

export const deleteEmployee = async (id) => {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
};