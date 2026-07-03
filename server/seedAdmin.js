import dotenv from "dotenv";
import bcrypt from "bcrypt";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import { execSync } from "child_process";

dotenv.config();

import pg from "pg";
const { Pool } = pg;
const pool = new Pool({ connectionString: process.env.DATABASE_URL });

async function seed() {
  const email = process.env.ADMIN_EMAIL || "admin@labootik.ci";
  const password = process.env.ADMIN_PASSWORD || "Labootik2026!";
  const name = process.env.ADMIN_NAME || "Labootik Admin";

  const passwordHash = await bcrypt.hash(password, 10);

  try {
    await pool.query(
      `CREATE TABLE IF NOT EXISTS admins (
        id SERIAL PRIMARY KEY,
        email TEXT UNIQUE NOT NULL,
        name TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT now()
      )`
    );

    const upsert = `INSERT INTO admins (email, name, password_hash)
      VALUES ($1, $2, $3)
      ON CONFLICT (email) DO UPDATE SET name = EXCLUDED.name, password_hash = EXCLUDED.password_hash`;

    await pool.query(upsert, [email.toLowerCase(), name, passwordHash]);
    console.log("Admin user seeded:", email);
  } catch (err) {
    console.error(err);
  } finally {
    await pool.end();
  }
}

seed();
