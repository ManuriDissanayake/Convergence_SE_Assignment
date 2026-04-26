package com.assignment.customermanagement.util;

import com.alibaba.excel.context.AnalysisContext;
import com.alibaba.excel.read.listener.ReadListener;
import com.assignment.customermanagement.dto.CustomerExcelDTO;
import com.assignment.customermanagement.repository.CustomerJdbcRepository;

import java.util.ArrayList;
import java.util.List;

public class CustomerExcelListener implements ReadListener<CustomerExcelDTO> {

    private static final int BATCH_COUNT = 5000;
    private List<CustomerExcelDTO> cachedDataList = new ArrayList<>(BATCH_COUNT);
    private final CustomerJdbcRepository customerJdbcRepository;

    public CustomerExcelListener(CustomerJdbcRepository customerJdbcRepository) {
        this.customerJdbcRepository = customerJdbcRepository;
    }

    @Override
    public void invoke(CustomerExcelDTO data, AnalysisContext context) {

        // 1. Mandatory Null Checks
        if (data.getName() == null || data.getNic() == null || data.getDob() == null || data.getName().trim().isEmpty()) {
            return; // Skip empty rows
        }

        // 2. Name Validation (Letters and spaces only)
        if (!data.getName().matches("^[A-Za-z\\s]+$")) {
            return; // Skip row if name has numbers/special characters
        }

        // 3. NIC Validation (Sri Lankan Format)
        if (!data.getNic().matches("^([0-9]{9}[vVxX]|[0-9]{12})$")) {
            return; // Skip row if NIC is invalid
        }

        // 4. DOB Validation (Ensure it's not in the future)
        try {
            java.time.LocalDate dob = java.time.LocalDate.parse(data.getDob());
            if (dob.isAfter(java.time.LocalDate.now())) {
                return; // Skip row if DOB is in the future
            }
        } catch (Exception e) {
            return; // Skip row if Date format is completely unreadable
        }

        cachedDataList.add(data);
        if (cachedDataList.size() >= BATCH_COUNT) {
            saveData();
            cachedDataList = new ArrayList<>(BATCH_COUNT); // clear memory
        }
    }

    @Override
    public void doAfterAllAnalysed(AnalysisContext context) {
        if (!cachedDataList.isEmpty()) {
            saveData();
        }
    }

    private void saveData() {
        customerJdbcRepository.batchInsertOrUpdate(cachedDataList);
    }
}