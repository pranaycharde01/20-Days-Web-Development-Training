
import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

// Use Neon in production and local PostgreSQL during development
const poolConfig = process.env.DATABASE_URL
  ? {
      connectionString: process.env.DATABASE_URL,
    }
  : {
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT) || 5432,
      database: process.env.DB_NAME,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
    };

const pool = new Pool({
  ...poolConfig,
  max: 10,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 10000,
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
