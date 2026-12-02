
import { useState } from "react";
import type { FormEvent } from "react";
import type { Employee, EmployeeFormData } from "../types/employee";

interface EmployeeFormProps {
  employee?: Employee | null;
  onSubmit: (data: EmployeeFormData) => Promise<void>;
  onCancel: () => void;
}

function EmployeeForm({
  employee,
  onSubmit,
  onCancel,
}: EmployeeFormProps) {
  const [formData, setFormData] = useState<EmployeeFormData>({
    name: employee?.name ?? "",
    email: employee?.email ?? "",
    department: employee?.department ?? "",
    designation: employee?.designation ?? "",
    salary: employee ? Number(employee.salary) : 0,
  });

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  function handleChange(
    event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: name === "salary" ? Number(value) : value,
    }));
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    try {
      setSubmitting(true);
      await onSubmit(formData);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save employee"
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="modal-overlay">
      <div className="employee-form-card">
        <div className="form-heading">
          <div>
            <h2>{employee ? "Edit Employee" : "Add Employee"}</h2>
            <p>Enter the employee information below.</p>
          </div>

          <button
            type="button"
            className="close-button"
            onClick={onCancel}
            aria-label="Close form"
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Full Name</label>
          <input
            id="name"
            name="name"
            type="text"
            placeholder="Enter full name"
            value={formData.name}
            onChange={handleChange}
            minLength={2}
            maxLength={100}
            required
          />

          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="Enter email address"
            value={formData.email}
            onChange={handleChange}
            maxLength={150}
            required
          />

          <label htmlFor="department">Department</label>
          <select
            id="department"
            name="department"
            value={formData.department}
            onChange={handleChange}
            required
          >
            <option value="">Select department</option>
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
            <option value="Sales">Sales</option>
          </select>

          <label htmlFor="designation">Designation</label>
          <input
            id="designation"
            name="designation"
            type="text"
            placeholder="Enter designation"
            value={formData.designation}
            onChange={handleChange}
            maxLength={100}
            required
          />

          <label htmlFor="salary">Monthly Salary (₹)</label>
          <input
            id="salary"
            name="salary"
            type="number"
            placeholder="Enter monthly salary"
            value={formData.salary}
            onChange={handleChange}
            min="0"
            step="0.01"
            required
          />

          {error && <p className="form-error">{error}</p>}

          <div className="form-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={onCancel}
              disabled={submitting}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="primary-button"
              disabled={submitting}
            >
              {submitting
                ? "Saving..."
                : employee
                  ? "Update Employee"
                  : "Save Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;
