
import { useCallback, useEffect, useState } from "react";
import "./App.css";

import { employeeService } from "./services/employeeService";
import type { Employee, EmployeeFormData } from "./types/employee";
import EmployeeForm from "./components/EmployeeForm";

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [selectedEmployee, setSelectedEmployee] = useState<Employee | null>(
    null
  );
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(0);
  const [totalItems, setTotalItems] = useState(0);

  const limit = 5;

  const loadEmployees = useCallback(async () => {
    try {
      setLoading(true);
      setError("");

      const response = await employeeService.getEmployees({
        page,
        limit,
        search,
      });

      setEmployees(response.data);
      setTotalPages(response.pagination.totalPages);
      setTotalItems(response.pagination.totalItems);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load employees"
      );
    } finally {
      setLoading(false);
    }
  }, [page, search]);

  useEffect(() => {
    loadEmployees();
  }, [loadEmployees]);

  async function handleSaveEmployee(data: EmployeeFormData) {
    if (selectedEmployee) {
      await employeeService.updateEmployee(selectedEmployee.id, data);
      setSuccess("Employee updated successfully!");
    } else {
      await employeeService.createEmployee(data);
      setSuccess("Employee added successfully!");
    }

    setIsFormOpen(false);
    setSelectedEmployee(null);

    if (!selectedEmployee) {
      setPage(1);
    }

    await loadEmployees();
  }

  function handleAddEmployee() {
    setSelectedEmployee(null);
    setIsFormOpen(true);
    setError("");
    setSuccess("");
  }

  function handleEditEmployee(employee: Employee) {
    setSelectedEmployee(employee);
    setIsFormOpen(true);
    setError("");
    setSuccess("");
  }

  async function handleDeleteEmployee(employee: Employee) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${employee.name}?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await employeeService.deleteEmployee(employee.id);

      setSuccess("Employee deleted successfully!");

      if (employees.length === 1 && page > 1) {
        setPage((previous) => previous - 1);
      } else {
        await loadEmployees();
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to delete employee"
      );
    }
  }

  const totalSalary = employees.reduce(
    (total, employee) => total + Number(employee.salary),
    0
  );

  const departments = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <div className="brand-icon">E</div>
          <span>EmployeeHub</span>
        </div>

        <div className="topbar-right">
          <span className="status-dot"></span>
          API Connected
        </div>
      </header>

      <main className="dashboard">
        <section className="welcome">
          <div>
            <p className="eyebrow">EMPLOYEE MANAGEMENT</p>
            <h1>Dashboard</h1>
            <p className="subtitle">
              Manage your team and employee information.
            </p>
          </div>

          <button className="primary-button" onClick={handleAddEmployee}>
            + Add Employee
          </button>
        </section>

        {success && (
          <div className="success-message" role="status">
            {success}
            <button onClick={() => setSuccess("")} aria-label="Dismiss">
              ×
            </button>
          </div>
        )}

        {error && (
          <div className="error-message" role="alert">
            {error}
            <button onClick={loadEmployees}>Retry</button>
          </div>
        )}

        <section className="stats">
          <div className="stat-card">
            <p>Total Employees</p>
            <h2>{totalItems}</h2>
            <span>Registered employees</span>
          </div>

          <div className="stat-card">
            <p>Departments on Current Page</p>
            <h2>{departments}</h2>
            <span>Departments represented</span>
          </div>

          <div className="stat-card">
            <p>Monthly Salary on Current Page</p>
            <h2>₹{totalSalary.toLocaleString("en-IN")}</h2>
            <span>Combined salary on this page</span>
          </div>
        </section>

        <section className="employee-section">
          <div className="section-heading">
            <div>
              <h2>Employees</h2>
              <p>View and manage your employee records.</p>
            </div>

            <button className="refresh-button" onClick={loadEmployees}>
              Refresh
            </button>
          </div>

          <div className="search-container">
            <input
              type="search"
              placeholder="Search by employee name or email..."
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              aria-label="Search employees"
            />
          </div>

          {loading && (
            <div className="message">Loading employees...</div>
          )}

          {!loading && !error && employees.length === 0 && (
            <div className="empty-state">
              <div className="empty-icon">👥</div>
              <h3>No employees found</h3>
              <p>
                {search
                  ? "Try a different search term."
                  : "Add your first employee to get started."}
              </p>
            </div>
          )}

          {!loading && employees.length > 0 && (
            <>
              <div className="table-wrapper">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Department</th>
                      <th>Designation</th>
                      <th>Salary</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {employees.map((employee) => (
                      <tr key={employee.id}>
                        <td>{employee.name}</td>
                        <td>{employee.email}</td>
                        <td>{employee.department}</td>
                        <td>{employee.designation}</td>
                        <td>
                          ₹{Number(employee.salary).toLocaleString("en-IN")}
                        </td>
                        <td>
                          <div className="action-buttons">
                            <button
                              className="edit-button"
                              onClick={() => handleEditEmployee(employee)}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-button"
                              onClick={() => handleDeleteEmployee(employee)}
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="pagination">
                <span>
                  Showing {employees.length} of {totalItems} employees
                </span>

                <div className="pagination-buttons">
                  <button
                    disabled={page <= 1}
                    onClick={() => setPage((previous) => previous - 1)}
                  >
                    Previous
                  </button>

                  <span>
                    Page {page} of {Math.max(totalPages, 1)}
                  </span>

                  <button
                    disabled={page >= totalPages}
                    onClick={() => setPage((previous) => previous + 1)}
                  >
                    Next
                  </button>
                </div>
              </div>
            </>
          )}
        </section>
      </main>

      {isFormOpen && (
        <EmployeeForm
          key={selectedEmployee?.id ?? "new"}
          employee={selectedEmployee}
          onSubmit={handleSaveEmployee}
          onCancel={() => {
            setIsFormOpen(false);
            setSelectedEmployee(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
