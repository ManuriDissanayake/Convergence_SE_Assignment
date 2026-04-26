import React, { useEffect, useState } from 'react';
import { listCustomers } from '../services/CustomerService';

const CustomerList = ({ onEdit }) => {
    const [customers, setCustomers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        listCustomers().then((response) => {
            setCustomers(response.data);
        }).catch(error => {
            console.error("Error fetching customers:", error);
        }).finally(() => {
            setIsLoading(false);
        });
    },[]);

    return (
        <div className="card mb-5 w-100">
            <div className="card-header bg-white border-bottom-0 pt-4 pb-3 px-4 d-flex justify-content-between align-items-center">
                <h4 className="fw-bold mb-0 text-dark"><i className="bi bi-database me-2" style={{ color: 'var(--primary-color)' }}></i>Customer Directory</h4>
                <span className="badge rounded-pill px-3 py-2 fs-6" style={{ backgroundColor: 'var(--primary-color)' }}>
                    <i className="bi bi-people-fill me-1"></i> Total: {customers.length}
                </span>
            </div>
            <div className="card-body p-0">
                {isLoading ? (
                    <div className="text-center py-5">
                        <div className="spinner-border" style={{ color: 'var(--primary-color)' }} role="status"></div>
                        <p className="mt-3 text-muted fw-bold">Syncing Database...</p>
                    </div>
                ) : customers.length === 0 ? (
                    <div className="text-center py-5 text-muted">
                        <i className="bi bi-folder-x display-1 text-light mb-3"></i>
                        <h5 className="fw-bold">No records found</h5>
                        <p className="text-muted">Use the form above or mass import an Excel file to populate the database.</p>
                    </div>
                ) : (
                    <div className="table-responsive">
                        <table className="table table-hover align-middle mb-0 border-top">
                            <thead className="table-light text-muted small text-uppercase" style={{ letterSpacing: '0.5px' }}>
                                <tr>
                                    <th className="ps-4 py-3 border-0">ID</th>
                                    <th className="py-3 border-0">Full Name</th>
                                    <th className="py-3 border-0">NIC</th>
                                    <th className="py-3 border-0">DOB</th>
                                    <th className="py-3 border-0">Mobile(s)</th>
                                    <th className="py-3 border-0">Location</th>
                                    <th className="pe-4 py-3 border-0 text-end">Action</th>
                                </tr>
                            </thead>
                            <tbody className="border-top-0">
                                {customers.map(customer =>
                                    <tr key={customer.id}>
                                        <td className="ps-4 text-muted fw-bold">#{customer.id}</td>
                                        <td className="fw-bold text-dark">
                                            <div className="d-flex align-items-center">
                                                <div className="bg-light rounded-circle d-flex justify-content-center align-items-center text-primary fw-bold me-3" style={{ width: '35px', height: '35px' }}>
                                                    {customer.name.charAt(0).toUpperCase()}
                                                </div>
                                                {customer.name}
                                            </div>
                                        </td>
                                        <td><span className="badge bg-secondary bg-opacity-10 text-secondary border border-secondary border-opacity-25 px-2 py-1">{customer.nicNumber}</span></td>
                                        <td className="text-muted">{customer.dateOfBirth}</td>
                                        <td className="text-muted">{customer.mobileNumbers && customer.mobileNumbers.length > 0 ? customer.mobileNumbers.join(', ') : '-'}</td>
                                        <td>
                                            {customer.addresses && customer.addresses.length > 0 && customer.addresses[0].city ? 
                                                <><i className="bi bi-geo-alt-fill text-danger opacity-75 me-1"></i> <span className="fw-semibold text-dark">{customer.addresses[0].city?.name}</span>, <span className="small text-muted">{customer.addresses[0].country?.name}</span></> 
                                                : <span className="text-muted fst-italic small">Unspecified</span>}
                                        </td>
                                        <td className="pe-4 text-end">
                                            <button 
                                                className="btn btn-sm btn-light border shadow-sm px-3 rounded-pill fw-bold" 
                                                style={{ color: 'var(--primary-color)' }}
                                                onClick={() => onEdit(customer)}>
                                                <i className="bi bi-pencil-square me-1"></i> Edit
                                            </button>
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CustomerList;