
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const pool = new Pool({
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 5000,
});

pool.on("connect", () => {
  console.log("PostgreSQL client connected.");
});

pool.on("error", (error) => {
  console.error("Unexpected PostgreSQL pool error:", error.message);
});

export const query = (text, params) => {
  return pool.query(text, params);
};

export const checkDatabaseConnection = async () => {
  const result = await pool.query("SELECT NOW() AS current_time");

  console.log("PostgreSQL database connected successfully.");
  return result.rows[0];
};

export const closeDatabaseConnection = async () => {
  await pool.end();
};
