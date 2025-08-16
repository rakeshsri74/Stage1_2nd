import React, { useState } from 'react';
import EmployeeList from './components/EmployeeList';
import EmployeeForm from './components/EmployeeForm';
import './App.css';

const App = () => {
  const [selected, setSelected] = useState(null);
  const [refreshFlag, setRefreshFlag] = useState(false);

  const refresh = () => setRefreshFlag(!refreshFlag);

  return (
    <div className="app-container">
      <h1>Employee Management System</h1>
      <EmployeeForm selected={selected} clearSelected={() => setSelected(null)} refresh={refresh} />
      <EmployeeList key={refreshFlag} onEdit={(emp) => setSelected(emp)} />
    </div>
  );
};

export default App;