# Day 20 – Final Demo and Technical Review

## Project: EmployeeHub

EmployeeHub is a full-stack employee management application built using React, TypeScript, Node.js, Express.js and PostgreSQL. It provides an interface to manage employee records through REST APIs.

## 1. Project Overview

**Frontend**

- React 19
- TypeScript
- Vite
- CSS

**Backend**

- Node.js
- Express.js
- PostgreSQL
- pg database driver

## 2. Application Features

- View employee records.
- Add new employees.
- Update employee information.
- Delete employee records.
- Search employees by name or email.
- Filter employees by department.
- Pagination.
- Input validation and error handling.
- REST API integration.

## 3. Application Architecture

1. React frontend sends HTTP requests.
2. Express.js receives requests through API routes.
3. Validation middleware checks employee input.
4. PostgreSQL executes database queries.
5. Backend returns JSON responses.
6. React updates the user interface.

## 4. Database Design

Database: `employeehub`

Table: `employees`

| Column      | Data Type     |
| ----------- | ------------- |
| id          | INTEGER       |
| name        | VARCHAR(100)  |
| email       | VARCHAR(150)  |
| department  | VARCHAR(100)  |
| designation | VARCHAR(100)  |
| salary      | NUMERIC(12,2) |
| created_at  | TIMESTAMPTZ   |
| updated_at  | TIMESTAMPTZ   |

**Database constraints:**

- Primary key on `id`.
- Unique constraint on `email`.
- Check constraint to prevent negative salaries.
- Indexes on name, email and department.

## 5. API Contract

Base endpoint: `/api/employees`

| Method | Endpoint             | Description           |
| ------ | -------------------- | --------------------- |
| GET    | `/api/employees`     | Retrieve employees    |
| GET    | `/api/employees/:id` | Retrieve one employee |
| POST   | `/api/employees`     | Create employee       |
| PUT    | `/api/employees/:id` | Update employee       |
| DELETE | `/api/employees/:id` | Delete employee       |

**Supported query parameters:**

- `page` – pagination page.
- `limit` – number of records per page.
- `search` – search by name or email.
- `department` – filter by department.

Health check: `/api/health`

## 6. Validation and Error Handling

- Input validation middleware.
- Duplicate email detection.
- Parameterized SQL queries.
- Centralized error handling.
- Request logging.
- JSON request size limit.
- Appropriate HTTP status codes.

## 7. Testing and Verification

- Frontend build and lint completed.
- Backend validation tests passed.
- Frontend employee form tests passed.
- Dependencies installed using `npm ci`.
- Backend health endpoint verified.
- Employee CRUD operations manually tested.
- Search, filtering and pagination verified.

**Automated test results:**

- Frontend: 4 tests passed.
- Backend: 4 tests passed.

## 8. Deployment

EmployeeHub is deployed as a full-stack web application.

- **Live Frontend (Vercel):** https://20-days-web-development-training-b3.vercel.app/
- **Backend API (Render):** https://employeehub-api-so60.onrender.com/api
- **API Health Check:** https://employeehub-api-so60.onrender.com/api/health
- **Database:** Neon PostgreSQL (Hosted Database)

The deployed frontend communicates with the backend API using environment configuration. The backend connects to the hosted Neon PostgreSQL database through a secure connection string configured in Render environment variables.

Sensitive credentials and database connection details are not included in the source code.

## 9. Security and Known Limitations

Security:

- Environment variables are used for configuration.
- `.env` files are excluded from Git.
- Parameterized SQL queries help protect against SQL injection.
- Backend input validation is implemented.

**Known limitations:**

- Authentication is not implemented.
- Role-based access control is not implemented.
- Employee operations are not currently restricted to Admin or HR users.

## 10. Future Improvements

- Implement authentication and authorization.
- Add Admin, HR Manager and Employee roles.
- Protect backend API endpoints using authorization middleware.
- Add integration and end-to-end tests.
- Improve monitoring and audit logging.

## 11. Learning Reflection

During this 20-day training, I improved my understanding of frontend and backend development.

I worked with React, TypeScript, Next.js, Express.js, PostgreSQL, Laravel and Angular.

Building EmployeeHub helped me understand CRUD operations, REST APIs, database integration, validation, testing, Git and GitHub.

I also learned the importance of secure backend authorization, environment configuration, deployment and documentation.

## 12. Local Setup

### Backend

```bash
cd Day18/server
npm install
```

Configure `.env` using `.env.example` as a reference. Create the PostgreSQL database and run the schema.

```bash
psql -U postgres -d employeehub -f schema.sql
npm run dev
```

### Frontend

```bash
cd Day18/client
npm install
```

Configure `VITE_API_URL` to point to the backend API.

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## 13. Source Code

GitHub Repository: [https://github.com/pranaycharde01/20-Days-Web-Development-Training](https://github.com/pranaycharde01/20-Days-Web-Development-Training)

EmployeeHub source code is available in the `Day18` folder. This folder contains the final Day 20 demo and technical review documentation.

---

**Day 20 – Final Demo and Technical Review Completed.**
