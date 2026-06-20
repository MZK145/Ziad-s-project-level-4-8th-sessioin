import mongoose from "mongoose";

// Flexible schema for intrusion logs
const logSchema = new mongoose.Schema({
  severity: String,
  payload: mongoose.Schema.Types.Mixed, // unpredictable structure
  timestamp: { type: Date, default: Date.now }
});

const Log = mongoose.model("Log", logSchema);

export default Log;
