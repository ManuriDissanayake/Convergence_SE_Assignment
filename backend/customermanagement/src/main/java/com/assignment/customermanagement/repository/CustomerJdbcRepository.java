package com.assignment.customermanagement.repository;

import com.assignment.customermanagement.dto.CustomerExcelDTO;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.BatchPreparedStatementSetter;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.SQLException;
import java.util.List;

@Repository
public class CustomerJdbcRepository {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    public void batchInsertOrUpdate(List<CustomerExcelDTO> batchList) {
        // This SQL inserts. If the NIC exists, it updates the name and DOB instead!
        String sql = "INSERT INTO customers (name, nic_number, date_of_birth) VALUES (?, ?, ?) " +
                "ON DUPLICATE KEY UPDATE name=VALUES(name), date_of_birth=VALUES(date_of_birth)";

        jdbcTemplate.batchUpdate(sql, new BatchPreparedStatementSetter() {
            @Override
            public void setValues(PreparedStatement ps, int i) throws SQLException {
                CustomerExcelDTO dto = batchList.get(i);
                ps.setString(1, dto.getName());
                ps.setString(2, dto.getNic());
                ps.setString(3, dto.getDob());
            }

            @Override
            public int getBatchSize() {
                return batchList.size();
            }
        });
    }
}