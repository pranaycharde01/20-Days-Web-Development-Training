
# Employee Management System - Relationship Diagram

## Database Relationship

```text
+----------------------+
|     departments      |
+----------------------+
| id (Primary Key)     |
| name                 |
| location             |
| created_at           |
| updated_at           |
+----------------------+
           |
           | 1
           |
           | hasMany
           |
           | *
+----------------------+
|      employees       |
+----------------------+
| id (Primary Key)     |
| name                 |
| email                |
| designation          |
| department_id (FK)   |
| created_at           |
| updated_at           |
+----------------------+
```

## Relationship Explanation

- One department can have many employees.
- Each employee belongs to one department.
- `employees.department_id` references `departments.id`.
- The foreign key uses cascade delete.

## Laravel Eloquent Relationships

**Department Model:**
- `hasMany(Employee::class)`

**Employee Model:**
- `belongsTo(Department::class)`
