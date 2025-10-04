![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/SpringBoot-2.7.12-brightgreen)
![React](https://img.shields.io/badge/React-18-blue)
![SQLite](https://img.shields.io/badge/SQLite-3.39.4-lightgrey)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow)
![MySQL](https://img.shields.io/badge/MySQL-8.0-blue)

🧑‍💼 Employee Data Management System

A full-stack CRUD (Create, Read, Update, Delete) application to manage employee records efficiently — 
built with React (frontend) and Spring Boot (backend).
Additionally, it includes a bonus feature to export the employee list as a downloadable PDF.

🚀 Project Overview
This project provides a complete workflow for managing employees, including:

Viewing all employees in a structured table.
Adding, updating, and deleting employee details.
Searching/filtering employees by name.
Downloading the full employee list as a PDF report.
Persistent storage using MySQL database.

🧩 Tech Stack

Frontend: Javascript, ReactJS, React-router, Axios, HTML, CSS
Backend: Java, Spring Boot (Java), Spring Data JPA
Database: MySQL
Build Tools: Maven (for backend), npm (for frontend), VSCode, Intellije, 
API Testing- PostMan

⚙️ Setup Instructions
🔹 1. Clone the Repository
git clone https://github.com/Bhavesh-Prajapati8412/employee-data-management.git
cd employee-data-management

🔹 2. Backend Setup (Spring Boot)
Navigate to the backend folder:
cd backend
Ensure you have Java 17+ and Maven installed.
Run the application:
mvn spring-boot:run
The backend will start at:
👉 http://localhost:8080

🔹 3. Frontend Setup (React)
Navigate to the frontend folder:
cd frontend
Install dependencies:
npm install
Run the development server:
npm start
The app will be live at:
👉 http://localhost:3000

🧪 Running Test Cases
🔹 Backend Tests
Inside the backend folder, run:
mvn test
Tests include:
CRUD API endpoint validation (GET, POST, PUT, DELETE)
Business logic and service layer testing using JUnit & Mockito

💡 Design Choices & Assumptions
MySQL chosen for simplicity.

Layered architecture: Controller → Service → Repository for clean separation of concerns.

Validation: Basic form validation on both frontend and backend.

Export PDF feature: Allows users to download a report of all employees in tabular format.

Search/Filter: Simple frontend-based search for user convenience.

🖼️ **Screenshots**

**Employee List View:**  
![Main Page](EMS%20Photos/MainPage.jpg)

**Add Employee Form:**  
![Add Employee Form](EMS%20Photos/AddEmployee.jpg)

**Edit Employee Form:**  
![Edit Employee Form](EMS%20Photos/UpdateEmployee.jpg)

**Export PDF Button:**  
![Export PDF Button](EMS%20Photos/MainPage.jpg)

**Export PDF Page:**  
![Export PDF Page](EMS%20Photos/ExportPDF%20page.jpg)

**MySQL DB Screenshot:**  
![Add/Edit Form](EMS%20Photos/MySQL%20DB.jpg)

**API Testing:**  
![API Testing Successfully](EMS%20Photos/APITesting.jpg)

✨ Bonus Features
🔍 Search/Filter by name
🧾 Export Employee List as PDF
🧠 Form Validation for clean data input

🧑‍💻 Author
Bhavesh Prajapati
📍 Full Stack Developer | Java | Spring Boot | | Javascript | React | MongoDB | MySQL
Contact Detail
Mo.No. 8412904742
Email ID- prajapatibhavesh444@gmail.com
