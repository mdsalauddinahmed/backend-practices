import React from 'react';
import InventoryList from './components/InventoryList';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <div className="container">
      <h1 className="text-center my-4">Inventory Management System</h1>
      <InventoryList />
    </div>
  );
}

export default App;
