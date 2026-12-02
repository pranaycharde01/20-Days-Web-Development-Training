
// @vitest-environment jsdom

import { describe, it, expect, vi, afterEach } from "vitest";
import {
  render,
  screen,
  fireEvent,
  waitFor,
  cleanup,
} from "@testing-library/react";
import "@testing-library/jest-dom/vitest";

import EmployeeForm from "./EmployeeForm";

// Clear the previous test's HTML after every test
afterEach(() => {
  cleanup();
});

describe("EmployeeForm", () => {
  it("renders the Add Employee form", () => {
    render(
      <EmployeeForm onSubmit={vi.fn()} onCancel={vi.fn()} />
    );

    expect(
      screen.getByRole("heading", { name: "Add Employee" })
    ).toBeInTheDocument();

    expect(
      screen.getByRole("button", { name: "Save Employee" })
    ).toBeInTheDocument();
  });

  it("submits employee details", async () => {
    const handleSubmit = vi.fn().mockResolvedValue(undefined);

    render(
      <EmployeeForm onSubmit={handleSubmit} onCancel={vi.fn()} />
    );

    fireEvent.change(screen.getByLabelText("Full Name"), {
      target: { value: "Test Employee" },
    });

    fireEvent.change(screen.getByLabelText("Email Address"), {
      target: { value: "test.employee@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Department"), {
      target: { value: "IT" },
    });

    fireEvent.change(screen.getByLabelText("Designation"), {
      target: { value: "Developer" },
    });

    fireEvent.change(screen.getByLabelText(/Monthly Salary/), {
      target: { value: "35000" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Save Employee" })
    );

    await waitFor(() => {
      expect(handleSubmit).toHaveBeenCalledWith({
        name: "Test Employee",
        email: "test.employee@example.com",
        department: "IT",
        designation: "Developer",
        salary: 35000,
      });
    });
  });

  it("calls onCancel when Cancel is clicked", () => {
    const handleCancel = vi.fn();

    render(
      <EmployeeForm onSubmit={vi.fn()} onCancel={handleCancel} />
    );

    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));

    expect(handleCancel).toHaveBeenCalledTimes(1);
  });

  it("displays an error when submission fails", async () => {
    const handleSubmit = vi
      .fn()
      .mockRejectedValue(new Error("Unable to save employee"));

    render(
      <EmployeeForm onSubmit={handleSubmit} onCancel={vi.fn()} />
    );

    fireEvent.change(screen.getByLabelText("Full Name"), {
      target: { value: "Test Employee" },
    });

    fireEvent.change(screen.getByLabelText("Email Address"), {
      target: { value: "test.employee@example.com" },
    });

    fireEvent.change(screen.getByLabelText("Department"), {
      target: { value: "IT" },
    });

    fireEvent.change(screen.getByLabelText("Designation"), {
      target: { value: "Developer" },
    });

    fireEvent.change(screen.getByLabelText(/Monthly Salary/), {
      target: { value: "35000" },
    });

    fireEvent.click(
      screen.getByRole("button", { name: "Save Employee" })
    );

    expect(
      await screen.findByText("Unable to save employee")
    ).toBeInTheDocument();
  });
});
