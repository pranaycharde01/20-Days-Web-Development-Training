
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import express from "express";
import request from "supertest";

import { validateEmployee } from "../middleware/validateEmployee.js";

const app = express();

app.use(express.json());

app.post("/api/employees", validateEmployee, (req, res) => {
  res.status(201).json({
    success: true,
    message: "Employee validation passed",
  });
});

describe("Employee validation", () => {
  it("accepts valid employee details", async () => {
    const response = await request(app)
      .post("/api/employees")
      .send({
        name: "Test Employee",
        email: "test.employee@example.com",
        department: "IT",
        designation: "Developer",
        salary: 35000,
      });

    assert.equal(response.status, 201);
    assert.equal(response.body.success, true);
  });

  it("rejects an invalid email address", async () => {
    const response = await request(app)
      .post("/api/employees")
      .send({
        name: "Test Employee",
        email: "wrong-email",
        department: "IT",
        designation: "Developer",
        salary: 35000,
      });

    assert.equal(response.status, 400);
    assert.equal(response.body.success, false);
    assert.ok(response.body.errors.email);
  });

  it("rejects a negative salary", async () => {
    const response = await request(app)
      .post("/api/employees")
      .send({
        name: "Test Employee",
        email: "test.employee@example.com",
        department: "IT",
        designation: "Developer",
        salary: -500,
      });

    assert.equal(response.status, 400);
    assert.ok(response.body.errors.salary);
  });

  it("rejects missing required fields", async () => {
    const response = await request(app)
      .post("/api/employees")
      .send({});

    assert.equal(response.status, 400);
    assert.ok(response.body.errors.name);
    assert.ok(response.body.errors.email);
    assert.ok(response.body.errors.department);
    assert.ok(response.body.errors.designation);
    assert.ok(response.body.errors.salary);
  });
});
