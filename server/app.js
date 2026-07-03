import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { query } from "./db.js";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: "100mb" }));
app.use(express.urlencoded({ extended: true, limit: "100mb" }));

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    console.error("JSON parse error", err.message, req.method, req.originalUrl);
    return res.status(400).json({ error: "Invalid JSON payload" });
  }
  next(err);
});

app.get("/", (req, res) => res.json({ ok: true }));

// Admin login (returns JWT)
app.post("/admin/login", async (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) return res.status(400).json({ error: "Missing credentials" });

  try {
    const result = await query("SELECT id, email, name, password_hash FROM admins WHERE email = $1", [
      email.toLowerCase(),
    ]);
    if (result.rowCount === 0) return res.status(401).json({ error: "Invalid credentials" });
    const user = result.rows[0];

    const match = await bcrypt.compare(password, user.password_hash);
    if (!match) return res.status(401).json({ error: "Invalid credentials" });

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      console.error("Missing JWT_SECRET in env");
      return res.status(500).json({ error: "Server misconfigured" });
    }

    const token = jwt.sign({ email: user.email, name: user.name }, secret, { expiresIn: "2h" });

    return res.json({ token, email: user.email, name: user.name });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// Validate token and return current admin
app.get("/admin/me", async (req, res) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ error: "Missing token" });
  const token = auth.slice(7);
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) return res.status(500).json({ error: "Server misconfigured" });
    const payload = jwt.verify(token, secret);
    return res.json(payload);
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
});

// Middleware to verify JWT
const verifyToken = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer ")) return res.status(401).json({ error: "Missing token" });
  const token = auth.slice(7);
  try {
    const secret = process.env.JWT_SECRET;
    if (!secret) return res.status(500).json({ error: "Server misconfigured" });
    const payload = jwt.verify(token, secret);
    req.admin = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: "Invalid token" });
  }
};

export const ensureProductSchema = async () => {
  await query("ALTER TABLE products ADD COLUMN IF NOT EXISTS images JSONB");
};

// Get all products
app.get("/admin/products", verifyToken, async (req, res) => {
  try {
    const result = await query("SELECT * FROM products ORDER BY created_at DESC");
    return res.json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// Get single product
app.get("/admin/products/:id", verifyToken, async (req, res) => {
  try {
    const result = await query("SELECT * FROM products WHERE id = $1", [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "Product not found" });
    return res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

app.get("/products", async (req, res) => {
  try {
    const result = await query(
      "SELECT id, name, description, price, category, images, image_url, stock_quantity, sku, created_at, updated_at FROM products ORDER BY created_at DESC"
    );
    return res.json(result.rows);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

app.get("/products/:id", async (req, res) => {
  try {
    const result = await query(
      "SELECT id, name, description, price, category, images, image_url, stock_quantity, sku, created_at, updated_at FROM products WHERE id = $1",
      [req.params.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: "Product not found" });
    return res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// Create product
app.post("/admin/products", verifyToken, async (req, res) => {
  const { name, description, price, category, image_url, images, stock_quantity, sku } = req.body;
  if (!name || !price) return res.status(400).json({ error: "Missing required fields" });

  console.log("create product payload", {
    name,
    description,
    price,
    category,
    image_url,
    images: Array.isArray(images) ? images.map((img) => (typeof img === "string" ? img.slice(0, 80) : img)) : images,
    stock_quantity,
    sku,
  });

  let productImages = null;
  if (Array.isArray(images) && images.length > 0) {
    productImages = images;
  } else if (typeof images === "string") {
    try {
      const parsed = JSON.parse(images);
      if (Array.isArray(parsed) && parsed.length > 0) {
        productImages = parsed;
      }
    } catch (parseError) {
      console.warn("Failed to parse images string as JSON", parseError);
    }
  } else if (image_url) {
    productImages = [image_url];
  }

  if (productImages && !Array.isArray(productImages)) {
    return res.status(400).json({ error: "Invalid images payload" });
  }

  const productImagesJson = productImages ? JSON.stringify(productImages) : null;
  console.log("productImagesJson length", productImagesJson ? productImagesJson.length : 0);

  try {
    const result = await query(
      "INSERT INTO products (name, description, price, category, images, image_url, stock_quantity, sku) VALUES ($1, $2, $3, $4, $5::jsonb, $6, $7, $8) RETURNING *",
      [name, description || null, price, category || null, productImagesJson, image_url || null, stock_quantity || 0, sku || null]
    );
    return res.status(201).json(result.rows[0]);
  } catch (err) {
    console.error("create product error", err);
    return res.status(500).json({ error: "Server error" });
  }
});

// Update product
app.put("/admin/products/:id", verifyToken, async (req, res) => {
  const { name, description, price, category, image_url, images, stock_quantity, sku } = req.body;
  if (!name || !price) return res.status(400).json({ error: "Missing required fields" });

  let productImages = null;
  if (Array.isArray(images) && images.length > 0) {
    productImages = images;
  } else if (typeof images === "string") {
    try {
      const parsed = JSON.parse(images);
      if (Array.isArray(parsed) && parsed.length > 0) {
        productImages = parsed;
      }
    } catch (parseError) {
      console.warn("Failed to parse images string as JSON", parseError);
    }
  } else if (image_url) {
    productImages = [image_url];
  }

  if (productImages && !Array.isArray(productImages)) {
    return res.status(400).json({ error: "Invalid images payload" });
  }

  const productImagesJson = productImages ? JSON.stringify(productImages) : null;

  try {
    const result = await query(
      "UPDATE products SET name = $1, description = $2, price = $3, category = $4, images = $5::jsonb, image_url = $6, stock_quantity = $7, sku = $8, updated_at = CURRENT_TIMESTAMP WHERE id = $9 RETURNING *",
      [name, description || null, price, category || null, productImagesJson, image_url || null, stock_quantity || 0, sku || null, req.params.id]
    );
    if (result.rowCount === 0) return res.status(404).json({ error: "Product not found" });
    return res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

// Delete product
app.delete("/admin/products/:id", verifyToken, async (req, res) => {
  try {
    const result = await query("DELETE FROM products WHERE id = $1 RETURNING id", [req.params.id]);
    if (result.rowCount === 0) return res.status(404).json({ error: "Product not found" });
    return res.json({ success: true, id: result.rows[0].id });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Server error" });
  }
});

export default app;
