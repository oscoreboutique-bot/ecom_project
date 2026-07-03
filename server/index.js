import app, { ensureProductSchema } from "./app.js";

const PORT = process.env.PORT || 4000;

(async () => {
  try {
    await ensureProductSchema();
  } catch (err) {
    console.error("Failed to ensure product schema", err);
  }

  app.listen(PORT, () => console.log(`Server listening on http://localhost:${PORT}`));
})();
