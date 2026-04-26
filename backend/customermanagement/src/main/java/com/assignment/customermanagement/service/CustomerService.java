package com.assignment.customermanagement.service;

import com.assignment.customermanagement.entity.Address;
import com.assignment.customermanagement.entity.Customer;
import com.assignment.customermanagement.repository.CustomerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class CustomerService {

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private MasterDataService masterDataService;

    @Autowired
    private com.assignment.customermanagement.repository.CustomerJdbcRepository customerJdbcRepository;

    public Customer saveCustomer(Customer customer) {

        if (customer.getAddresses() != null) {
            for (Address address : customer.getAddresses()) {
                address.setCustomer(customer);
                if (address.getCity() != null && address.getCity().getId() != null) {
                    address.setCity(masterDataService.getCity(address.getCity().getId()));
                }
                if (address.getCountry() != null && address.getCountry().getId() != null) {
                    address.setCountry(masterDataService.getCountry(address.getCountry().getId()));
                }
            }
        }

        // VALIDATION: Ensure Family Member ID actually exists in the DB!
        if (customer.getFamilyMembers() != null && !customer.getFamilyMembers().isEmpty()) {
            List<Customer> managedFamilyMembers = new ArrayList<>();
            for (Customer fm : customer.getFamilyMembers()) {
                if (fm.getId() != null) {
                    Customer existingFm = customerRepository.findById(fm.getId())
                            .orElseThrow(() -> new IllegalArgumentException("Validation Error: Family Member with ID " + fm.getId() + " does not exist in the database."));
                    managedFamilyMembers.add(existingFm);
                }
            }
            customer.setFamilyMembers(managedFamilyMembers);
        }

        return customerRepository.save(customer);
    }

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Customer getCustomerById(Long id) {
        return customerRepository.findById(id).orElse(null);
    }

    public void processExcelFile(java.io.InputStream inputStream) {
        com.alibaba.excel.EasyExcel.read(inputStream, com.assignment.customermanagement.dto.CustomerExcelDTO.class,
                new com.assignment.customermanagement.util.CustomerExcelListener(customerJdbcRepository)).sheet().doRead();
    }
}