# Day 14 – Laravel Eloquent and Validation

A Laravel-based Employee Management API demonstrating Eloquent relationships, form request validation, pagination, factories, seeders, and feature testing.

## Technologies Used

- PHP 8.3
- Laravel 13
- SQLite
- Laravel Eloquent ORM
- PHPUnit

## Features

- Department and Employee management models
- One-to-many relationship between departments and employees
- Form Request validation
- Employee listing with pagination
- Model factories and database seeders
- Automated feature tests
- JSON API responses

## Database Relationship

- One Department has many Employees.
- Each Employee belongs to one Department.
- `employees.department_id` references `departments.id`.

See [Relationship Diagram](docs/relationship-diagram.md).

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/employees` | List employees with pagination |
| POST | `/api/employees` | Create an employee |

## Validation Rules

- Name: Required string, maximum 255 characters.
- Email: Required, valid and unique.
- Designation: Required string, maximum 255 characters.
- Department ID: Required and must exist.

Invalid data returns HTTP 422 with validation errors.

## API Response Sample

See [API Response Sample](docs/api-response.json).

## Installation and Setup

```bash
git clone https://github.com/pranaycharde01/20-Days-Web-Development-Training.git
cd 20-Days-Web-Development-Training/Day14
composer install
php artisan migrate
php artisan db:seed
php artisan serve
```

API base URL: `http://127.0.0.1:8000/api`

## Run Tests

```bash
php artisan test
```

## Test Results

- 4 feature tests passed.
- 16 assertions passed.
- Valid employee creation tested.
- Invalid data validation tested.
- Duplicate email rejection tested.
- Employee pagination tested.

## Learning Outcome

Learned Laravel Eloquent relationships, Form Request validation, pagination, factories, seeders, and automated feature testing.