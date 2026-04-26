import axios from 'axios';

const REST_API_BASE_URL = 'http://localhost:8080/api/customers';

export const listCustomers = () => {
    return axios.get(REST_API_BASE_URL);
};

export const createCustomer = (customer) => {
    return axios.post(REST_API_BASE_URL, customer);
};

// ADD THIS NEW METHOD
export const updateCustomer = (id, customer) => {
    return axios.put(`${REST_API_BASE_URL}/${id}`, customer);
};
