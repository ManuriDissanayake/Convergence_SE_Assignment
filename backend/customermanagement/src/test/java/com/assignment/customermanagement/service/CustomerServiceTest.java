package com.assignment.customermanagement.service;

import com.assignment.customermanagement.entity.Customer;
import com.assignment.customermanagement.repository.CustomerRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.extension.ExtendWith;
import org.mockito.InjectMocks;
import org.mockito.Mock;
import org.mockito.junit.jupiter.MockitoExtension;

import java.time.LocalDate;
import java.util.Arrays;
import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.*;

@ExtendWith(MockitoExtension.class)
public class CustomerServiceTest {

    // @Mock creates a fake version of the repository so we don't hit the real database
    @Mock
    private CustomerRepository customerRepository;

    @Mock
    private MasterDataService masterDataService;

    // @InjectMocks injects the fake repository into our real CustomerService
    @InjectMocks
    private CustomerService customerService;

    private Customer sampleCustomer;

    // @BeforeEach runs before every single test to set up fresh dummy data
    @BeforeEach
    void setUp() {
        sampleCustomer = new Customer();
        sampleCustomer.setId(1L);
        sampleCustomer.setName("John Doe");
        sampleCustomer.setNicNumber("123456789V");
        sampleCustomer.setDateOfBirth(LocalDate.of(1990, 1, 1));
    }

    @Test
    public void testSaveCustomer() {
        // 1. Tell the fake repository what to do
        when(customerRepository.save(any(Customer.class))).thenReturn(sampleCustomer);

        // 2. Test the actual service method
        Customer savedCustomer = customerService.saveCustomer(sampleCustomer);

        // 3. Verify the result
        assertNotNull(savedCustomer);
        assertEquals("John Doe", savedCustomer.getName());
        verify(customerRepository, times(1)).save(sampleCustomer);
    }

    @Test
    public void testGetAllCustomers() {
        when(customerRepository.findAll()).thenReturn(Arrays.asList(sampleCustomer));

        List<Customer> customers = customerService.getAllCustomers();

        assertEquals(1, customers.size());
        assertEquals("123456789V", customers.get(0).getNicNumber());
    }

    @Test
    public void testGetCustomerById() {
        when(customerRepository.findById(1L)).thenReturn(Optional.of(sampleCustomer));

        Customer foundCustomer = customerService.getCustomerById(1L);

        assertNotNull(foundCustomer);
        assertEquals(1L, foundCustomer.getId());
    }
}