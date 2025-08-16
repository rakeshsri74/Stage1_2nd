package com.cts.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.cts.entity.Employee;
import com.cts.repository.EmployeeRepository;

@Service
public class EmployeeServiceImpl implements EmployeeService {

	 @Autowired
	    private EmployeeRepository repo;

	    @Override
	    public Employee saveEmployee(Employee emp) {
	        return repo.save(emp);
	    }

	    @Override
	    public List<Employee> getAllEmployees() {
	        return repo.findAll();
	    }

	    @Override
	    public Employee getEmployeeById(Long id) {
	        return repo.findById(id).orElse(null);
	    }

	    @Override
	    public Employee updateEmployee(Long id, Employee emp) {
	        emp.setId(id);
	        return repo.save(emp);
	    }

	    @Override
	    public void deleteEmployee(Long id) {
	        repo.deleteById(id);
	    }

}
