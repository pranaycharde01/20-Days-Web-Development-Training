# EmployeeHub – Full-Stack Employee Management System

EmployeeHub is a responsive full-stack employee management application built using React, TypeScript, Node.js, Express.js, and PostgreSQL.

It allows users to create, view, update, delete, search, and paginate employee records.

## Live Demo

**EmployeeHub – Live Website:** https://20-days-web-development-training-b3.vercel.app/

## Features

- Employee CRUD operations (Create, Read, Update, Delete)
- Search employees by name or email
- Pagination with 5 employees per page
- Employee form validation
- PostgreSQL database integration
- REST API using Express.js
- CORS configuration
- Environment-based configuration
- Responsive desktop and mobile interface
- Consistent API responses and error handling

## Technology Stack

**Frontend**
- React
- TypeScript
- Vite
- CSS

**Backend**
- Node.js
- Express.js
- PostgreSQL
- pg
- express-validator

## Project Structure

```text
Day18/
├── client/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── types/
│   │   ├── App.tsx
│   │   └── App.css
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── config/
│   ├── middleware/
│   ├── routes/
│   ├── .env.example
│   ├── schema.sql
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Requirements

- Node.js and npm
- PostgreSQL
- Git

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/pranaycharde01/20-Days-Web-Development-Training.git
cd 20-Days-Web-Development-Training/Day18
```

### 2. Create the database

Open PostgreSQL and run:

```sql
CREATE DATABASE employeehub;
```

### 3. Set up the database schema

Open a terminal inside the `server` folder and run:

```bash
psql -U postgres -d employeehub -f schema.sql
```

### 4. Configure the backend

Navigate to the server folder:

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and enter your local PostgreSQL password in `.env`.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 5. Configure the frontend

Open another terminal:

```bash
cd client
npm install
```

Copy `.env.example` to `.env`.

Start the frontend:

```bash
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | API health check |
| GET | `/api/employees` | Get employees |
| GET | `/api/employees/:id` | Get one employee |
| POST | `/api/employees` | Create employee |
| PUT | `/api/employees/:id` | Update employee |
| DELETE | `/api/employees/:id` | Delete employee |

### Pagination and Search

Example:

```text
GET /api/employees?page=1&limit=5&search=Rahul
```

Optional query parameters:
- `page`: Page number
- `limit`: Records per page
- `search`: Employee name or email
- `department`: Filter by department

## Validation and Error Handling

- Required employee fields are validated.
- Invalid email addresses are rejected.
- Salary must be zero or greater.
- Duplicate email addresses are rejected.
- Invalid employee IDs and missing employees return appropriate errors.
- API errors use consistent JSON response structures.

## Testing

The frontend production build can be checked using:

```bash
cd client
npm run build
```

Frontend lint check:

```bash
npm run lint
```

## Security Notes

- Environment variables are excluded from Git.
- Never commit actual database passwords or secrets.
- Backend validation is applied to employee creation and updates.

## Author

**Pranay Charde**

- GitHub: https://github.com/pranaycharde01
- LinkedIn: https://linkedin.com/in/pranay-charde-61680427a/

## Training Project

20-Day Web Development Intern Training – Day 18

**Project:** EmployeeHub – Full-Stack Employee Management System
