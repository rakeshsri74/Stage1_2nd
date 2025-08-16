package com.cts.service;

import java.util.List;

import com.cts.entity.Employee;

public interface EmployeeService {

	Employee saveEmployee(Employee emp);
    List<Employee> getAllEmployees();
    Employee getEmployeeById(Long id);
    Employee updateEmployee(Long id, Employee emp);
    void deleteEmployee(Long id);
}
