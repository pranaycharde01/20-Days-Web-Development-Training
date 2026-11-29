# Day 13 - Laravel Employee Management System

A simple Employee Management System built using Laravel. This project demonstrates Laravel fundamentals, MVC architecture, database migrations, CRUD operations, and form validation.

## Technologies Used

- PHP
- Laravel
- SQLite
- Blade
- HTML

## Features

- View all employees
- Add new employees
- Update employee details
- Validate required fields
- Prevent duplicate email addresses
- Display success and validation messages

## Project Structure

- `app/Models/Employee.php` - Employee model
- `app/Http/Controllers/EmployeeController.php` - Employee controller
- `routes/web.php` - Application routes
- `database/migrations/` - Database migration
- `resources/views/employees/` - Blade views

## Installation and Setup

1. Clone the repository.
2. Navigate to the Day13 directory.
3. Install dependencies:

   ```bash
   composer install
   ```

4. Create the environment file:

   ```bash
   cp .env.example .env
   ```

5. Generate