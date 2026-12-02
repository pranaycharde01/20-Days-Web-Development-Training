
import { body, validationResult } from "express-validator";

export const validateEmployee = [
  body("name")
    .trim()
    .notEmpty()
    .withMessage("Name is required")
    .isLength({ min: 2, max: 100 })
    .withMessage("Name must be between 2 and 100 characters"),

  body("email")
    .trim()
    .notEmpty()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Please enter a valid email")
    .isLength({ max: 150 })
    .withMessage("Email cannot exceed 150 characters")
    .normalizeEmail(),

  body("department")
    .trim()
    .notEmpty()
    .withMessage("Department is required")
    .isLength({ max: 100 })
    .withMessage("Department cannot exceed 100 characters"),

  body("designation")
    .trim()
    .notEmpty()
    .withMessage("Designation is required")
    .isLength({ max: 100 })
    .withMessage("Designation cannot exceed 100 characters"),

  body("salary")
    .notEmpty()
    .withMessage("Salary is required")
    .isFloat({ min: 0 })
    .withMessage("Salary must be a number greater than or equal to 0"),

  (req, res, next) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      const formattedErrors = {};

      errors.array().forEach((error) => {
        if (!formattedErrors[error.path]) {
          formattedErrors[error.path] = [];
        }

        formattedErrors[error.path].push(error.msg);
      });

      return res.status(400).json({
        success: false,
        message: "Validation failed",
        errors: formattedErrors,
      });
    }

    next();
  },
];
