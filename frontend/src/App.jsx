import React, { useState } from "react";
import CustomerList from "./components/CustomerList";
import CustomerForm from "./components/CustomerForm";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./index.css";

function App() {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [editingCustomer, setEditingCustomer] = useState(null);

  const handleCustomerAdded = () => {
    setRefreshTrigger(prev => prev + 1);
    setEditingCustomer(null);
  };

  const handleEditCustomer = (customer) => {
    setEditingCustomer(customer);
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <div className="app-bg min-vh-100">

      {/* NAVBAR ONLY */}
      <nav className="top-nav shadow-lg">
        <div className="container-fluid px-5 d-flex justify-content-between align-items-center">

          <div className="brand-wrap">
            <div className="brand-icon">
              <i className="bi bi-people-fill"></i>
            </div>

            <div>
              <h3 className="brand-title">
                Customer Management System
              </h3>
              <p className="brand-subtitle">
                Enterprise Customer Registry Dashboard
              </p>
            </div>
          </div>

          <div className="admin-chip">
            <i className="bi bi-shield-check"></i>
            Admin Panel
          </div>

        </div>
      </nav>

      {/* MAIN CONTENT */}
      <div className="container-fluid px-5 py-5">

        <CustomerForm
          editingCustomer={editingCustomer}
          onCustomerAdded={handleCustomerAdded}
          onCancelEdit={() => setEditingCustomer(null)}
        />

        <div className="section-divider"></div>

        <CustomerList
          key={refreshTrigger}
          onEdit={handleEditCustomer}
        />

      </div>

    </div>
  );
}

export default App;