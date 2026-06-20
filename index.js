import express from "express";
import mongoose from "mongoose";
import sanitize from "mongo-sanitize";
import Log from "./models/Log.js";

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect("mongodb://localhost:27017/securityLogs")
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.error("❌ Connection Error:", err));

// 1. Seed sample logs
app.post("/api/logs/seed", async (req, res) => {
  const sampleLogs = [
    { severity: "low", payload: { ip: "192.168.1.1" } },
    { severity: "high", payload: { ip: "10.0.0.5", exploit: "SQLi" } }
  ];
  await Log.insertMany(sampleLogs);
  res.json({ message: "Sample logs inserted" });
});

// 2. Vulnerable search endpoint (before patch)
app.get("/api/logs/search-vulnerable", async (req, res) => {
  const { severity } = req.query;
  const logs = await Log.find({ severity }); // ❌ vulnerable to injection
  res.json(logs);
});

// 3. Secure search endpoint (after patch)
app.get("/api/logs/search", async (req, res) => {
  const { severity } = req.query;
  const safeSeverity = sanitize(severity); // ✅ strips malicious operators
  const logs = await Log.find({ severity: safeSeverity });
  res.json(logs);
});

app.listen(3000, () => {
  console.log("🚀 Server running at http://localhost:3000");
});
