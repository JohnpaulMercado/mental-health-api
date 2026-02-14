import { db } from "./db.js";
import express from "express";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.get("/test-db", async (req, res) => {
  try {
    const [rows] = await db.query("SELECT 1");
    res.json({ status: "DB Connected", rows });
  } catch (error) {
    res.status(500).json({ status: "Error", message: error.message });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});