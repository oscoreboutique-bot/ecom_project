import serverless from "serverless-http";
import app, { ensureProductSchema } from "../server/app.js";

// Ensure product schema once on cold start
ensureProductSchema().catch((err) => console.error("ensureProductSchema error:", err));

const handler = serverless(app);

export default async function (req, res) {
  return handler(req, res);
}
