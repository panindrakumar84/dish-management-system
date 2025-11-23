import { Pool, PoolConfig } from "pg";
import config from "./index";

const poolConfig: PoolConfig = {
  connectionString: config.databaseUrl,
  max: 20,
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
};

export const pool = new Pool(poolConfig);

pool.on("connect", () => {
  console.log("Database connected");
});

pool.on("error", (err) => {
  console.error("Database connection error: ", err);
});

process.on("SIGTERM", async () => {
  await pool.end();
  console.log("Database pool closed");
});
