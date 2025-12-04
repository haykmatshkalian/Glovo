package com.HM.footplatform.food_platform.service;

import com.HM.footplatform.food_platform.entity.Customer;
import com.HM.footplatform.food_platform.repository.CustomerRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CustomerService {

    private final CustomerRepository customerRepository;

    public CustomerService(CustomerRepository customerRepository) {
        this.customerRepository = customerRepository;
    }

    public Customer createCustomer(Customer customer) {
        return customerRepository.save(customer);
    }

    public Optional<Customer> getCustomerById(Long id) {
        return customerRepository.findById(id);
    }

    public List<Customer> getAllCustomers() {
        return customerRepository.findAll();
    }

    public Customer updateCustomer(Customer updatedCustomer) {
        Long id = updatedCustomer.getCustomerId();
        return customerRepository.findById(id)
                .map(existing -> {
                    existing.setName(updatedCustomer.getName());
                    existing.setAddress(updatedCustomer.getAddress());
                    existing.setPhone(updatedCustomer.getPhone());
                    return customerRepository.save(existing);
                })
                .orElseThrow(() -> new RuntimeException("Customer not found"));
    }

    public void deleteCustomerById(Long id) {
        customerRepository.deleteById(id);
    }
}
