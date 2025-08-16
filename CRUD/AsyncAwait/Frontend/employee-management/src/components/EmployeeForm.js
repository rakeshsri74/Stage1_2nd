import React, { useState, useEffect } from 'react';
import { addEmployee, updateEmployee } from '../services/EmployeeService';

const EmployeeForm = ({ selected, clearSelected, refresh }) => {
  const [employee, setEmployee] = useState({ name: '', email: '', department: '' });

  useEffect(() => {
    if (selected) {
      setEmployee(selected);
    } else {
      setEmployee({ name: '', email: '', department: '' });
    }
  }, [selected]);

  const handleChange = e => {
    setEmployee({ ...employee, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (employee.id) {
      await updateEmployee(employee.id, employee);
    } else {
      await addEmployee(employee);
    }
    clearSelected();
    refresh();
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{employee.id ? 'Edit' : 'Add'} Employee</h2>
      <input name="name" value={employee.name} onChange={handleChange} placeholder="Name" required />
      <input name="email" value={employee.email} onChange={handleChange} placeholder="Email" required />
      <input name="department" value={employee.department} onChange={handleChange} placeholder="Department" required />
      <button type="submit">Save</button>
    </form>
  );
};

export default EmployeeForm;