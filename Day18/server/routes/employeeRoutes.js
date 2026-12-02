
import express from "express";
import { query } from "../config/db.js";
import { validateEmployee } from "../middleware/validateEmployee.js";

const router = express.Router();

// GET: Retrieve employees with pagination and search
router.get("/", async (req, res, next) => {
  try {
    const page = Math.max(Number.parseInt(req.query.page, 10) || 1, 1);
    const limit = Math.min(
      Math.max(Number.parseInt(req.query.limit, 10) || 5, 1),
      100
    );
    const offset = (page - 1) * limit;
    const search = String(req.query.search || "").trim();
    const department = String(req.query.department || "").trim();

    const conditions = [];
    const values = [];

    if (search) {
      values.push(`%${search}%`);
      conditions.push(
        `(name ILIKE $${values.length} OR email ILIKE $${values.length})`
      );
    }

    if (department) {
      values.push(department);
      conditions.push(`department = $${values.length}`);
    }

    const whereClause = conditions.length
      ? `WHERE ${conditions.join(" AND ")}`
      : "";

    const countResult = await query(
      `SELECT COUNT(*) FROM employees ${whereClause}`,
      values
    );

    const totalItems = Number(countResult.rows[0].count);
    const totalPages = Math.ceil(totalItems / limit);

    const employeeResult = await query(
      `SELECT * FROM employees
       ${whereClause}
       ORDER BY id DESC
       LIMIT $${values.length + 1}
       OFFSET $${values.length + 2}`,
      [...values, limit, offset]
    );

    res.json({
      success: true,
      message: "Employees retrieved successfully",
      data: employeeResult.rows,
      pagination: {
        currentPage: page,
        totalPages,
        totalItems,
        limit,
      },
    });
  } catch (error) {
    next(error);
  }
});

// GET: Retrieve one employee
router.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID",
      });
    }

    const result = await query(
      "SELECT * FROM employees WHERE id = $1",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.json({
      success: true,
      message: "Employee retrieved successfully",
      data: result.rows[0],
    });
  } catch (error) {
    next(error);
  }
});

// POST: Create employee
router.post("/", validateEmployee, async (req, res, next) => {
  try {
    const { name, email, department, designation, salary } = req.body;

    const result = await query(
      `INSERT INTO employees
       (name, email, department, designation, salary)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING *`,
      [name, email, department, designation, salary]
    );

    res.status(201).json({
      success: true,
      message: "Employee created successfully",
      data: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "An employee with this email already exists",
      });
    }

    next(error);
  }
});

// PUT: Update employee
router.put("/:id", validateEmployee, async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID",
      });
    }

    const { name, email, department, designation, salary } = req.body;

    const result = await query(
      `UPDATE employees
       SET name = $1,
           email = $2,
           department = $3,
           designation = $4,
           salary = $5,
           updated_at = CURRENT_TIMESTAMP
       WHERE id = $6
       RETURNING *`,
      [name, email, department, designation, salary, id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.json({
      success: true,
      message: "Employee updated successfully",
      data: result.rows[0],
    });
  } catch (error) {
    if (error.code === "23505") {
      return res.status(409).json({
        success: false,
        message: "An employee with this email already exists",
      });
    }

    next(error);
  }
});

// DELETE: Remove employee
router.delete("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({
        success: false,
        message: "Invalid employee ID",
      });
    }

    const result = await query(
      "DELETE FROM employees WHERE id = $1 RETURNING id",
      [id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Employee not found",
      });
    }

    res.json({
      success: true,
      message: "Employee deleted successfully",
      data: null,
    });
  } catch (error) {
    next(error);
  }
});

export default router;

