


# User Management Application

A simple **User Management** web application with authentication and CRUD functionality, built using **Spring Boot** (Java 21) for the backend and **Angular 20** for the frontend. 

---

## Features

- **Authentication**
  - Username & password login using Spring Security +jwt token
  - Secured REST APIs
  - Unauthorized users are redirected to the login page

- **Landing Page**
  - login by user name password
  - Displays a grid/table of all users
  - Basic user information: username, email, status

- **User Management (CRUD)**
  - Create new users
  - Edit and update existing users
  - Delete users
  - All operations via REST APIs

---

## Tech Stack

**Backend:**

- Java 21
- Spring Boot
- Spring Security
- REST API
- MYSQL database

**Frontend:**

- Angular 20
- TypeScript
- HTML / CSS
- Angular Services for API integration

---

## How to Run the Project

### Backend (Spring Boot)

1. Ensure **Java 21** and **Maven** are installed.
2. Navigate to the backend project directory.
3. Build the project:
   ```bash
   mvn clean install
````

4. Run the application:

   ```bash
   mvn spring-boot:run
   ```
5. The backend will start at:


### Frontend (Angular)

1. Ensure **Node.js (v18+)** and **Angular CLI** are installed.
2. Navigate to the frontend project directory.
3. Install dependencies:

   ```bash
   npm install
   ```
4. Run the Angular application:

   ```bash
   ng serve
   ```
5. Access the frontend at:

   ```
   http://localhost:4200
   ```

> ⚠️ Make sure the backend is running before starting the frontend to ensure API calls work correctly.

---

## Default Login Credentials

Username | Password 
-------- | -------- 
admin    | admin123 
user1    | user123  

> You can add additional users via the frontend or directly through the API.

---

## Assumptions & Notes

* **Security**

  * Spring Security secures the APIs
  * Passwords are stored securely using **BCrypt hashing**
  * Unauthorized users are redirected to login page

*

* **Validation**

  * User input validation is implemented (e.g., email format, required fields)

* **Architecture**

  * Follows clean architecture: `controller -> service -> repository`
  * Proper separation of concerns for maintainability

* **UI**

  * good and functional design
  * Basic form validation on create/update forms
  * Uses Angular services for REST API integration

---

## API Endpoints (Example)

* `POST /api/auth/login` – Login user
* `GET /api/users` – Get all users
* `POST /api/users` – Create a new user
* `PUT /api/users/{id}` – Update user by ID
* `DELETE /api/users/{id}` – Delete user by ID

---

