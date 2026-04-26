import React, { useState, useEffect } from 'react';
import { createCustomer, updateCustomer } from '../services/CustomerService';
import Swal from 'sweetalert2'; 

const CustomerForm = ({ onCustomerAdded, editingCustomer, onCancelEdit }) => {
    const [name, setName] = useState('');
    const [nicNumber, setNicNumber] = useState('');
    const[dateOfBirth, setDateOfBirth] = useState('');
    const [mobile, setMobile] = useState('');
    const[addressLine1, setAddressLine1] = useState('');
    const [addressLine2, setAddressLine2] = useState('');
    const [cityId, setCityId] = useState("");
    const[countryId, setCountryId] = useState("");
    const [familyMemberId, setFamilyMemberId] = useState('');
    const[file, setFile] = useState(null);

    const [isSaving, setIsSaving] = useState(false);
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        if (editingCustomer) {
            setName(editingCustomer.name || '');
            setNicNumber(editingCustomer.nicNumber || '');
            setDateOfBirth(editingCustomer.dateOfBirth || '');
            if (editingCustomer.mobileNumbers && editingCustomer.mobileNumbers.length > 0) {
                setMobile(editingCustomer.mobileNumbers.join(', '));
            } else {
                setMobile('');
            }
            if (editingCustomer.addresses && editingCustomer.addresses.length > 0) {
                setAddressLine1(editingCustomer.addresses[0].addressLine1 || '');
                setAddressLine2(editingCustomer.addresses[0].addressLine2 || '');
                setCityId(editingCustomer.addresses[0].city?.id || "");
                setCountryId(editingCustomer.addresses[0].country?.id || "");
            }
        } else {
            clearForm(); 
        }
    }, [editingCustomer]);

    const clearForm = () => {
        setName('');
        setNicNumber('');
        setDateOfBirth('');
        setMobile('');
        setAddressLine1('');
        setAddressLine2('');
        setCityId("");
        setCountryId("");
        setFamilyMemberId('');
        setFile(null);
    };

    const validateForm = () => {
        if (!name.trim()) { Swal.fire('Validation Error', 'Name is required.', 'warning'); return false; }
        if (!/^[A-Za-z\s]+$/.test(name)) { Swal.fire('Validation Error', 'Name can contain only letters.', 'warning'); return false; }

        const nicPattern = /^([0-9]{9}[vVxX]|[0-9]{12})$/;
        if (!nicNumber.trim()) { Swal.fire('Validation Error', 'NIC is required.', 'warning'); return false; }
        if (!nicPattern.test(nicNumber)) { Swal.fire('Validation Error', 'Enter valid NIC (e.g. 123456789V or 200012345678).', 'warning'); return false; }

        if (!dateOfBirth) { Swal.fire('Validation Error', 'Date of Birth is required.', 'warning'); return false; }
        const today = new Date();
        const dob = new Date(dateOfBirth);
        if (dob > today) { Swal.fire('Validation Error', 'Date of Birth cannot be in the future.', 'warning'); return false; }

        if (mobile.trim()) {
            const mobilesArray = mobile.split(',').map(m => m.trim());
            for (let m of mobilesArray) {
                if (!/^0\d{9}$/.test(m)) {
                    Swal.fire('Validation Error', `Invalid mobile: ${m}. Must be 10 digits starting with 0. Separate multiple with commas.`, 'warning');
                    return false;
                }
            }
        }
        return true;
    };

    const saveCustomer = (e) => {
        e.preventDefault();
        if (!validateForm()) return;
        setIsSaving(true);

        const mobileNumbersArray = mobile.trim() ? mobile.split(',').map(m => m.trim()) :[];

        const customer = {
            name, nicNumber, dateOfBirth,
            mobileNumbers: mobileNumbersArray,
            addresses: (addressLine1 || cityId || countryId) ?[{
                addressLine1, addressLine2,
                city: cityId ? { id: parseInt(cityId) } : null,
                country: countryId ? { id: parseInt(countryId) } : null
            }] :[],
            familyMembers: familyMemberId ? [{ id: parseInt(familyMemberId) }] :[]
        };

        const handleError = (err) => {
            const errorMsg = err.response?.data && typeof err.response.data === 'string'
                ? err.response.data : 'Failed to process request. Check if NIC is duplicate.';
            Swal.fire('Error!', errorMsg, 'error');
        };

        if (editingCustomer) {
            updateCustomer(editingCustomer.id, customer).then(() => {
                Swal.fire('Updated!', 'Customer updated successfully.', 'success');
                onCustomerAdded();
            }).catch(handleError).finally(() => setIsSaving(false));
        } else {
            createCustomer(customer).then(() => {
                Swal.fire('Saved!', 'New customer created.', 'success');
                onCustomerAdded();
            }).catch(handleError).finally(() => setIsSaving(false));
        }
    };

    const handleFileUpload = (e) => {
        e.preventDefault();
        if (!file) { Swal.fire('Warning', 'Please select an Excel file first.', 'warning'); return; }

        setIsUploading(true);
        const formData = new FormData();
        formData.append("file", file);

        fetch('http://localhost:8080/api/customers/upload', {
            method: 'POST',
            body: formData,
        })
        .then(response => {
            if (response.ok) {
                Swal.fire('Uploaded!', 'Batch records processed successfully!', 'success');
                onCustomerAdded();
                setFile(null);
            } else {
                Swal.fire('Error!', 'File processing failed.', 'error');
            }
        })
        .catch(() => Swal.fire('Error!', 'Network issue occurred.', 'error'))
        .finally(() => setIsUploading(false));
    };

    return (
        <div className="row g-4 align-items-stretch">
            <div className="col-12 col-lg-8 col-xl-9">
                <div className="card h-100 w-100">
                    <div className="card-header bg-white border-bottom-0 pt-4 pb-2 px-4">
                        <h4 className="fw-bold" style={{ color: 'var(--primary-color)' }}>
                            {editingCustomer ? <span><i className="bi bi-pencil-square me-2"></i>Edit Customer Data</span> : <span><i className="bi bi-person-plus-fill me-2"></i>New Customer Onboarding</span>}
                        </h4>
                        <p className="text-muted small">Fields marked with an asterisk (*) are mandatory.</p>
                    </div>
                    <div className="card-body px-4 pb-4">
                        <form onSubmit={saveCustomer}>
                            <div className="row g-4">
                                {/* Left Column: Personal Info */}
                                <div className="col-12 col-md-6">
                                    <h6 className="text-uppercase text-muted fw-bold mb-3 border-bottom pb-2" style={{ letterSpacing: '1px', fontSize: '0.8rem' }}>Personal Details</h6>
                                    
                                    {/* FLOATING LABELS ADDED HERE */}
                                    <div className="form-floating mb-3">
                                        <input type="text" id="floatingName" className="form-control" placeholder="Full Name" value={name} onChange={(e)=> setName(e.target.value.replace(/[^A-Za-z\s]/g,''))} required />
                                        <label htmlFor="floatingName">Full Name *</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input type="text" id="floatingNic" className="form-control" placeholder="NIC Number (Unique)" value={nicNumber} onChange={(e) => setNicNumber(e.target.value)} required />
                                        <label htmlFor="floatingNic">NIC Number (Unique) *</label>
                                    </div>

                                    <div className="form-floating mb-4">
                                        <input type="date" id="floatingDob" className="form-control" placeholder="Date of Birth" value={dateOfBirth} onChange={(e) => setDateOfBirth(e.target.value)} required />
                                        <label htmlFor="floatingDob">Date of Birth *</label>
                                    </div>
                                    
                                    <h6 className="text-uppercase text-muted fw-bold mb-3 border-bottom pb-2" style={{ letterSpacing: '1px', fontSize: '0.8rem' }}>Contact & Relationships</h6>
                                    
                                    <div className="form-floating mb-3">
                                        <input type="text" id="floatingMobile" className="form-control" placeholder="Mobiles (comma separated)" value={mobile} onChange={(e) => setMobile(e.target.value.replace(/[^0-9, ]/g, ''))} />
                                        <label htmlFor="floatingMobile">Mobiles (e.g. 077..., 071...)</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input type="number" id="floatingFamily" className="form-control" placeholder="Family Member ID" min="1" value={familyMemberId} onChange={(e) => { const val = e.target.value; if (val === '' || Number(val) >= 1) setFamilyMemberId(val); }} />
                                        <label htmlFor="floatingFamily">Family Member ID (Optional)</label>
                                    </div>
                                </div>

                                {/* Right Column: Address Details */}
                                <div className="col-12 col-md-6">
                                    <h6 className="text-uppercase text-muted fw-bold mb-3 border-bottom pb-2" style={{ letterSpacing: '1px', fontSize: '0.8rem' }}>Address Details</h6>
                                    
                                    <div className="form-floating mb-3">
                                        <input type="text" id="floatingAdd1" className="form-control" placeholder="Address Line 1" value={addressLine1} onChange={(e) => setAddressLine1(e.target.value)} />
                                        <label htmlFor="floatingAdd1">Address Line 1</label>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input type="text" id="floatingAdd2" className="form-control" placeholder="Address Line 2" value={addressLine2} onChange={(e) => setAddressLine2(e.target.value)} />
                                        <label htmlFor="floatingAdd2">Address Line 2</label>
                                    </div>
                                    
                                    <div className="form-floating mb-3">
                                        <select className="form-select" id="floatingCity" value={cityId} onChange={(e) => setCityId(e.target.value)}>
                                            <option value="" disabled>Select City</option>
                                            <option value="1">Colombo</option>
                                            <option value="2">Kandy</option>
                                            <option value="3">New York</option>
                                            <option value="4">London</option>
                                        </select>
                                        <label htmlFor="floatingCity">City</label>
                                    </div>

                                    <div className="form-floating mb-4">
                                        <select className="form-select" id="floatingCountry" value={countryId} onChange={(e) => setCountryId(e.target.value)}>
                                            <option value="" disabled>Select Country</option>
                                            <option value="1">Sri Lanka</option>
                                            <option value="2">United States</option>
                                            <option value="3">United Kingdom</option>
                                        </select>
                                        <label htmlFor="floatingCountry">Country</label>
                                    </div>
                                </div>
                            </div>

                            <div className="d-flex gap-3 mt-3 pt-3 border-top">
                                <button type="submit" className="btn btn-primary px-5 py-2 fw-bold shadow-sm rounded-pill" disabled={isSaving}>
                                    {isSaving ? <span className="spinner-border spinner-border-sm me-2"></span> : <i className="bi bi-check2-circle me-2 fs-5 align-middle"></i>}
                                    {editingCustomer ? 'Update Customer' : 'Save Customer'}
                                </button>
                                {editingCustomer && (
                                    <button type="button" className="btn btn-light px-4 py-2 fw-bold shadow-sm rounded-pill border" onClick={onCancelEdit}>
                                        Cancel Edit
                                    </button>
                                )}
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="col-12 col-lg-4 col-xl-3">
                <div className="card h-100 bg-white" style={{ border: '2px dashed #cbd5e1' }}>
                    <div className="card-body text-center d-flex flex-column justify-content-center p-4">
                        <div className="mb-4">
                            <div className="d-inline-flex justify-content-center align-items-center bg-light rounded-circle p-4 mb-3" style={{ width: '80px', height: '80px' }}>
                                <i className="bi bi-file-earmark-excel-fill text-success fs-1"></i>
                            </div>
                            <h5 className="fw-bold mb-2">Mass Import</h5>
                            <p className="text-muted small">Upload an Excel (.xlsx) file to create or update up to 1,000,000 records at once.</p>
                        </div>
                        
                        <input type="file" className="form-control mb-4" accept=".xlsx" onChange={(e) => setFile(e.target.files[0])} />
                        
                        <button className="btn btn-success w-100 py-2 fw-bold rounded-pill shadow-sm" onClick={handleFileUpload} disabled={isUploading}>
                            {isUploading ? (
                                <><span className="spinner-border spinner-border-sm me-2"></span> Processing Batch...</>
                            ) : (
                                <><i className="bi bi-cloud-arrow-up-fill me-2 fs-5 align-middle"></i> Upload File</>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CustomerForm;