// src/App.js
import React from 'react';
import './App.css';
import EmployeeTable from './components/EmployeeTable';

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1 className="main-heading">Employee Data Table</h1>
      </header>
      <main>
        <EmployeeTable />
      </main>
    </div>
  );
}

export default App;