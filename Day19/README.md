# Day 19: Hardening, Documentation, and Deployment Basics

## Live Demo

**EmployeeHub – Live Website:** https://20-days-web-development-training-b3.vercel.app/

## 1. Overview

**Project:** EmployeeHub – Employee Management System

**Objective:** Prepare the existing Day 18 full-stack EmployeeHub application for a safe and reproducible demo.

Day 19 focuses on improving security, validating application inputs, adding request logging, testing the application, and documenting setup and deployment requirements.

## 2. Technology Stack

### Frontend
- React
- TypeScript
- Vite
- ESLint
- Vitest
- React Testing Library

### Backend
- Node.js
- Express.js
- PostgreSQL
- express-validator
- Supertest

## 3. Security and Hardening

### Environment Variables
- Used environment variables for application configuration.
- Added `.env.example` files for frontend and backend setup.
- Kept actual `.env` files out of Git.
- Added environment files to `.gitignore`.

### Request Logging
- Implemented HTTP request logging.
- Logs include HTTP method, request URL, response status code, and response duration.

### Input Validation
- Added server-side validation using express-validator.
- Validated employee name, email, department, designation, and salary.
- Invalid requests return HTTP 400 with descriptive validation errors.

### Request Size Limit
- Configured Express JSON body limit to 10 KB.

### Pagination
- Verified API pagination using page and limit query parameters.
- API response includes current page, total pages, total items, and page limit.

## 4. Testing

### Frontend Tests
Command:

```bash
npm test -- --run
```

Results:
- 4 tests passed.
- Employee form rendering verified.
- Employee form submission verified.
- Cancel functionality verified.
- Error handling verified.

### Backend Tests

Command:

```bash
npm test
```

Results:
- 4 tests passed.
- Valid employee data accepted.
- Invalid email rejected.
- Negative salary rejected.
- Missing required fields rejected.

## 5. Code Quality and Build

Frontend lint:

```bash
npm run lint
```

Result: Passed.

Frontend production build:

```bash
npm run build
```

Result: Passed.

Backend security audit:

```bash
npm audit
```

Result: 0 vulnerabilities found after applying dependency updates.

## 6. Clean Installation

Frontend:

```bash
cd Day18/client
npm ci
```

Backend:

```bash
cd Day18/server
npm ci
```

Both installations completed successfully using the package lock files.

## 7. Application Verification

The following functionality was verified in the browser:

- Backend API connection.
- Employee dashboard loading.
- Employee records displayed from PostgreSQL.
- Employee search.
- Pagination.
- Add employee.
- Edit employee.
- Delete employee.
- Dashboard statistics.

The API health endpoint was also verified:

```text
http://localhost:5000/api/health
```

## 8. Local Setup Instructions

### Prerequisites
- Node.js and npm
- PostgreSQL
- Git

### Backend Setup

```bash
cd Day18/server
npm ci
```

Create a `.env` file using `.env.example` and configure the PostgreSQL connection details.

Ensure PostgreSQL is running and the `employeehub` database and required schema are available.

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Frontend Setup

Open another terminal:

```bash
cd Day18/client
npm ci
```

Create a `.env` file using `.env.example`.

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## 9. Deployment Notes

The application was tested locally. It has not yet been deployed to a public hosting platform.

Before deployment:

- Configure production environment variables.
- Never upload `.env` files or database passwords.
- Use a managed PostgreSQL database or securely hosted database.
- Configure the frontend API URL to point to the deployed backend.
- Configure backend CORS for the deployed frontend domain.
- Run frontend tests, lint, and production build.
- Run backend tests and security audit.
- Verify the health endpoint after deployment.
- Use HTTPS in production.

## 10. Learning Outcomes

Completed the following learning objectives:

- Environment variable and secret management.
- Request logging and request-size limits.
- Server-side input validation.
- API pagination.
- Automated frontend and backend testing.
- Clean dependency installation using `npm ci`.
- Production build and lint verification.
- Security audit and dependency updates.
- Application documentation and deployment preparation.

---

**Day 19 Status: Completed**

**Project:** EmployeeHub – Full-Stack Employee Management System
