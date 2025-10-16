import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDB } from "./database/connect.js";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());

app.get("/health", (_req, res) => res.json({ ok: true }));

const port = Number(process.env.PORT || 4000);
const mongoUri = process.env.MONGO_URI || "mongodb://localhost:27017/proyecto_listas";

connectDB(mongoUri)
  .then(() => app.listen(port, () => console.log(`API on :${port}`)))
  .catch((err) => {
    console.error("[db] connection error:", err);
    process.exit(1);
  });
