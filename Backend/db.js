import { Pool } from "pg";

const pool = new Pool({
  user: "postgres",
  password: "admin123",
  host: "localhost",
  port: 5432,
  database: "todoDB"
});

export default pool;