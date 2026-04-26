package com.assignment.customermanagement.dto;

import com.alibaba.excel.annotation.ExcelProperty;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CustomerExcelDTO {

    // The names here must match your Excel column headers exactly!
    // index = 0 means the VERY FIRST column (Column A) in the Excel file
    @ExcelProperty(index = 0)
    private String name;

    // index = 1 means Column B
    @ExcelProperty(index = 1)
    private String nic;

    // index = 2 means Column C
    @ExcelProperty(index = 2)
    private String dob;

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getNic() {
        return nic;
    }

    public void setNic(String nic) {
        this.nic = nic;
    }

    public String getDob() {
        return dob;
    }

    public void setDob(String dob) {
        this.dob = dob;
    }
}