-- Create Database
CREATE DATABASE IF NOT EXISTS customer_management;
USE customer_management;

-- DDL (Data Definition Language)

CREATE TABLE countries (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE cities (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    country_id BIGINT,
    FOREIGN KEY (country_id) REFERENCES countries(id)
);

CREATE TABLE customers (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    date_of_birth DATE NOT NULL,
    nic_number VARCHAR(255) NOT NULL UNIQUE
);

CREATE TABLE customer_mobiles (
    customer_id BIGINT NOT NULL,
    mobile_number VARCHAR(255),
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE addresses (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    address_line1 VARCHAR(255),
    address_line2 VARCHAR(255),
    city_id BIGINT,
    country_id BIGINT,
    customer_id BIGINT,
    FOREIGN KEY (city_id) REFERENCES cities(id),
    FOREIGN KEY (country_id) REFERENCES countries(id),
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE
);

CREATE TABLE customer_family_members (
    customer_id BIGINT NOT NULL,
    family_member_id BIGINT NOT NULL,
    FOREIGN KEY (customer_id) REFERENCES customers(id) ON DELETE CASCADE,
    FOREIGN KEY (family_member_id) REFERENCES customers(id) ON DELETE CASCADE
);

-- DML (Data Manipulation Language) - Master Data

INSERT INTO countries (id, name) VALUES 
(1, 'Sri Lanka'), 
(2, 'United States'), 
(3, 'United Kingdom');

INSERT INTO cities (id, name, country_id) VALUES 
(1, 'Colombo', 1), 
(2, 'Kandy', 1), 
(3, 'New York', 2), 
(4, 'London', 3);

-- (Note: Hibernate will auto-generate the tables automatically using spring.jpa.hibernate.ddl-auto=update)