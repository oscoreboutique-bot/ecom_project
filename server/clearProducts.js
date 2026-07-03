import { query } from "./db.js";

async function clearProducts() {
  try {
    const deleteResult = await query("DELETE FROM products");
    console.log(`Deleted ${deleteResult.rowCount} product(s).`);

    const seqQuery = await query("SELECT pg_get_serial_sequence('products', 'id') AS seq_name");
    const seqName = seqQuery.rows[0]?.seq_name;
    if (seqName) {
      await query(`SELECT setval($1, 1, false)`, [seqName]);
      console.log(`Reset sequence ${seqName} to 1.`);
    } else {
      console.log("No serial sequence found for products.id.");
    }

    process.exit(0);
  } catch (err) {
    console.error("Failed to clear products:", err);
    process.exit(1);
  }
}

await clearProducts();
