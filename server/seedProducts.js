import dotenv from "dotenv";
import fs from "fs";
import { query } from "./db.js";

dotenv.config();

async function seed() {
  try {
    console.log("Running products migration...");
    const migrationSQL = fs.readFileSync("./migrations/002_products.sql", "utf-8");
    await query(migrationSQL);
    console.log("Products table created and seeded successfully!");
  } catch (error) {
    console.error("Error seeding products:", error.message);
    process.exit(1);
  }
}

seed();
