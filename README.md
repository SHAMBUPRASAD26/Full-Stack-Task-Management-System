Full-Stack Task Management System

Spring Boot + React.js + JWT Authentication + Role-Based Access + MySQL

This project was developed as part of the Backend/Frontend Developer Internship Assignment, implementing secure authentication, role-based authorization, CRUD operations, scalable structure, and an interactive frontend UI.

 Live Features Overview:
✔ User Registration (JWT auto-login)
✔ User Login (JWT authentication)
✔ Role-Based Access (USER & ADMIN)
✔ Admin can upgrade users to admin
✔ Create / Edit / Delete Tasks
✔ View tasks belonging only to logged-in user
✔ Protected routes using tokens
✔ Backend API documentation (Swagger / Postman)
✔ Input validation & global exception handling
✔ Scalable backend folder structure
✔ Secure password hashing (BCrypt)
✔ CORS-enabled for frontend communication

 Technology Stack:
Backend (Spring Boot)

Spring Boot 3.5.8

Spring Web

Spring Security

JWT (JJWT 0.11.5)

Spring Data JPA

MySQL Driver

Spring Validation

Lombok

Swagger / Springdoc (Optional)

Frontend (React.js)

React 18

Axios

React Router DOM

LocalStorage for token

Fetching protected resources with JWT

Database

MySQL 8+

📁 Project Structure
Backend Structure
backend/
├─ src/main/java/com/example/backend/
│  ├─ controller/
│  ├─ entity/
│  ├─ repository/
│  ├─ service/
│  ├─ security/
│  ├─ config/
│  └─ BackendApplication.java
├─ src/main/resources/
│  └─ application.properties
└─ pom.xml

Frontend Structure
frontend/
├─ src/
│  ├─ services/
│  ├─ components/
│  ├─ utils/
│  ├─ App.js
│  └─ index.js
├─ .env
└─ package.json

🔐 Authentication & Authorization Flow
User Registers → Backend stores hashed password (BCrypt)
Login → Backend returns JWT
React stores token in LocalStorage
Axios attaches token in headers
Spring Security validates JWT
Admin endpoints require ROLE_ADMIN
Task CRUD restricted to task owner
🚀 Backend Setup Instructions
📌 Prerequisites

Java 17 or Java 21

Maven

MySQL running locally

📌 Update MySQL credentials in application.properties
spring.datasource.url=jdbc:mysql://localhost:3306/assessment_db?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=YOUR_PASSWORD
app.jwt.secret=A_LONG_RANDOM_32_CHAR_SECRET_KEY

📌 Run backend
cd backend
mvn clean install
mvn spring-boot:run


Backend runs at:

http://localhost:8080


Swagger (if enabled):

http://localhost:8080/swagger-ui/index.html

🖥️ Frontend Setup Instructions
📌 Install dependencies
cd frontend
npm install


Optional: Enable proxy in package.json:

"proxy": "http://localhost:8080"

📌 Start frontend
npm start


Runs on:

http://localhost:3000

📌 REST API Endpoints
🔐 Authentication
Register
POST /api/v1/auth/register

Login
POST /api/v1/auth/login

📌 Task APIs (Requires JWT)
GET    /api/v1/tasks
POST   /api/v1/tasks
GET    /api/v1/tasks/{id}
PUT    /api/v1/tasks/{id}
DELETE /api/v1/tasks/{id}

🛡️ Admin APIs (Requires ROLE_ADMIN)
POST /api/v1/admin/assign-admin?email={email}

🛠️ Database Instructions

After registering your first user, manually promote them to admin:

USE assessment_db;

INSERT INTO user_roles (user_id, roles)
VALUES (1, 'ROLE_ADMIN');


Then login again → token now includes ROLE_ADMIN.

📄 Postman Collection

A Postman collection is included in the repository:

postman_collection.json


It contains:

Register

Login

All Task APIs

Admin promotion API

📌 Scalability Notes (as required in assignment)

JWT authentication is stateless, allowing horizontal scaling.

Microservice-ready architecture — tasks, auth, admin can be separated.

Database scaling possible through read replicas and partitioning.

Caching (optional) with Redis can boost read-heavy endpoints.

Docker support for containerized deployment.

Load balancing possible with NGINX or cloud providers (AWS, Azure).

Clean layered architecture allows fast onboarding and expansion.

Testing:

Register a user

Login → token stored automatically

Access dashboard

Create/Edit/Delete tasks

Promote a user to admin via SQL

Test admin-only endpoints

Build for production:
Backend:
mvn clean package
java -jar target/backend.jar

Frontend:
npm run build
serve -s build

Author

Your Name
Full Stack Developer | Java | Spring Boot | React
GitHub: https://github.com/SHAMBUPRASAD26