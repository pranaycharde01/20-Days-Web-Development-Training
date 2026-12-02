
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import employeeRoutes from "./routes/employeeRoutes.js";
import {
  checkDatabaseConnection,
  closeDatabaseConnection,
} from "./config/db.js";

import {
  notFound,
  errorHandler,
} from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// CORS configuration
const allowedOrigins = [
  process.env.CLIENT_ORIGIN,
  "http://localhost:5173",
  "https://20-days-web-development-training-b3.vercel.app",
].filter(Boolean);

// Allow Vercel deployment and preview URLs for this project
const vercelDeploymentPattern =
  /^https:\/\/20-days-web-development-training-b3b9-[a-z0-9-]+-pranaycharde01\.vercel\.app$/;

app.use(
  cors({
    origin: (origin, callback) => {
      if (
        !origin ||
        allowedOrigins.includes(origin) ||
        vercelDeploymentPattern.test(origin)
      ) {
        callback(null, true);
      } else {
        callback(new Error(`Not allowed by CORS: ${origin}`));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type"],
  })
);

// Request logging
app.use((req, res, next) => {
  const startTime = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - startTime;

    console.log(
      `${req.method} ${req.originalUrl} ${res.statusCode} - ${duration}ms`
    );
  });

  next();
});

// Parse incoming JSON with a size limit
app.use(express.json({ limit: "10kb" }));

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    message: "EmployeeHub API is running",
  });
});

// Employee routes
app.use("/api/employees", employeeRoutes);

// Handle unknown routes and errors
app.use(notFound);
app.use(errorHandler);

// Start server after database connection succeeds
const startServer = async () => {
  try {
    await checkDatabaseConnection();

    const server = app.listen(PORT, () => {
      console.log(`EmployeeHub API running at http://localhost:${PORT}`);
    });

    const shutdown = async () => {
      console.log("Shutting down server...");

      server.close(async () => {
        await closeDatabaseConnection();
        process.exit(0);
      });
    };

    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
};

startServer();
