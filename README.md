# Customer Management System

A Full-Stack Customer Management application built with Java 8 (Spring Boot), React JS, and MariaDB. This project handles customer CRUD operations, complex relationships (Addresses, Multiple Mobiles, Family Members), and high-performance bulk processing of up to 1,000,000 records via Excel upload.

## 🚀 Technologies Used
* **Backend:** Java 8, Spring Boot 2.7, Spring Data JPA, JDBC Template, Maven, JUnit.
* **Frontend:** React JS (Vite), Axios, Bootstrap.
* **Database:** MariaDB.
* **Libraries:** Alibaba EasyExcel (for memory-efficient large file parsing), Lombok.

## 💡 Key Optimizations & Architecture
1. **Handling 1,000,000 Excel Records (Memory Optimization):**
   Standard Apache POI crashes with `OutOfMemoryError` on 1M rows. This app uses **Alibaba EasyExcel** to read the file line-by-line using a SAX parser. Data is batched in chunks of 5,000 and inserted using **Spring JdbcTemplate `batchUpdate`** with an `ON DUPLICATE KEY UPDATE` query, making it lightning fast and memory safe.
2. **Minimal DB Calls for Master Data:**
   As per the requirement, Cities and Countries are cached in a server-side `HashMap` during application startup (`@PostConstruct`). When assigning cities/countries to addresses, the DB is bypassed entirely, fulfilling the "minimal DB calls" requirement.

## 📁 Folder Structure
* `/frontend` - React JS application.
* `/backend/customermanagement` - Spring Boot Java 8 application.
* `/DDL and DML Scripts` - Contains `database-scripts.sql` for initial MariaDB setup.

## 🛠️ Setup Instructions

### 1. Database Setup
1. Install MariaDB and start the service.
2. Execute the SQL script provided in `/DDL and DML Scripts/database-scripts.sql` to create the `customer_management` database and populate the Master Data (Cities & Countries).
3. Ensure your MariaDB credentials match the `application.properties` in the backend.

### 2. Backend Setup
1. Navigate to `/backend/customermanagement`.
2. Ensure you are using **Java 8**.
3. Run the application using Maven:
   ```bash
   mvn spring-boot:run
4. The backend will start on http://localhost:8080. Hibernate will automatically generate the remaining tables (customers, addresses, etc).

### 3. Frontend Setup
1. Navigate to `/frontend`.
2. Install dependencies:
   ```bash
   npm install
3. Start the development server:
   ```bash
   npm run dev
4. The frontend will start on http://localhost:5173.

## 🧪 Testing

Automated JUnit tests have been written for the core CustomerService layer, mocking the database repositories to ensure isolated business logic testing.
To run the tests:

1. The backend includes JUnit tests. Run them using:
   ```bash
   cd backend/customermanagement
   mvn test
