
-- EmployeeHub database schema

CREATE TABLE IF NOT EXISTS employees (
    id SERIAL PRIMARY KEY,

    name VARCHAR(100) NOT NULL,

    email VARCHAR(150) NOT NULL UNIQUE,

    department VARCHAR(100) NOT NULL,

    designation VARCHAR(100) NOT NULL,

    salary NUMERIC(12, 2) NOT NULL CHECK (salary >= 0),

    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Index for faster department filtering
CREATE INDEX IF NOT EXISTS idx_employees_department
ON employees(department);

-- Index for faster employee name searches
CREATE INDEX IF NOT EXISTS idx_employees_name
ON employees(name);

-- Index for faster email searches
CREATE INDEX IF NOT EXISTS idx_employees_email
ON employees(email);
