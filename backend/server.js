const express = require("express");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const { spawn } = require("child_process"); // <-- Added for Python integration

const app = express();

// ------------------- MIDDLEWARE -------------------
app.use(cors());
app.use(express.json());

// ------------------- IMAGE UPLOAD SETUP -------------------
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    if (!fs.existsSync("uploads")) fs.mkdirSync("uploads");
    cb(null, "uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, file.originalname);
  },
});
const upload = multer({ storage });

// ------------------- TEMP IN-MEMORY HISTORY STORAGE -------------------
let analysisHistory = [];

// ======================================================================
// 📌 IMAGE ANALYSIS MODULE  (Connected to real model.py)
// ======================================================================
app.post("/api/analyze", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No image uploaded" });

  // Call Python model.py for prediction
  const pythonProcess = spawn("python", ["backend/model.py", req.file.path]);

  pythonProcess.stdout.on("data", (data) => {
    try {
      const result = JSON.parse(data.toString());
      res.json({ success: true, result });
    } catch (err) {
      console.error("Parsing error:", err);
      res.status(500).json({ error: "Failed to parse model output" });
    }
  });

  pythonProcess.stderr.on("data", (err) => {
    console.error("Python error:", err.toString());
    res.status(500).json({ error: "Model prediction failed" });
  });
});

// ======================================================================
// 📌 SAVE HISTORY (Result.tsx Save Button)
// ======================================================================
app.post("/api/history", (req, res) => {
  const entry = req.body;

  if (!entry || !entry.result) {
    return res.status(400).json({ error: "Invalid history entry" });
  }

  entry.id = Date.now();
  entry.date = new Date().toISOString();

  analysisHistory.push(entry);

  res.json({
    success: true,
    message: "Saved to history",
    entry,
  });
});

// ======================================================================
// 📌 GET HISTORY (History Page)
// ======================================================================
app.get("/api/history", (req, res) => {
  res.json(analysisHistory);
});

// ======================================================================
// 📌 IMAGE UPLOAD (Used by Image Upload Module, optional endpoint)
// ======================================================================
app.post("/api/image", upload.single("image"), (req, res) => {
  if (!req.file) return res.status(400).json({ error: "No image uploaded" });

  // Forward to /api/analyze internally for real prediction
  const pythonProcess = spawn("python", ["backend/model.py", req.file.path]);

  pythonProcess.stdout.on("data", (data) => {
    try {
      const result = JSON.parse(data.toString());
      res.json(result);
    } catch (err) {
      console.error("Parsing error:", err);
      res.status(500).json({ error: "Failed to parse model output" });
    }
  });

  pythonProcess.stderr.on("data", (err) => {
    console.error("Python error:", err.toString());
    res.status(500).json({ error: "Model prediction failed" });
  });
});

// ======================================================================
// 📌 SYMPTOM CHECKER API (Dummy for now, will be upgraded later)
// ======================================================================
app.post("/api/symptoms", (req, res) => {
  const { symptoms, additionalInfo } = req.body;

  if (!symptoms || symptoms.length === 0) {
    return res.status(400).json({ error: "No symptoms provided" });
  }

  res.status(501).json({ error: "Symptom checker not implemented yet" });
});

// ======================================================================
// 📌 CHATBOT MODULE
// ======================================================================
app.post("/api/chatbot", (req, res) => {
  const { message } = req.body;

  if (!message || message.trim() === "") {
    return res.status(400).json({ reply: "Please enter a message" });
  }

  const responses = [
    "Based on your question, I'd recommend consulting a dermatologist for proper evaluation.",
    "Maintain good skin hygiene and avoid irritants.",
    "This analysis is for educational purposes only. Consult a dermatologist.",
    "I understand your concern. If symptoms worsen, please meet a doctor.",
  ];

  const reply = responses[Math.floor(Math.random() * responses.length)];

  res.json({ reply });
});

// ======================================================================
// 📌 FEEDBACK MODULE
// ======================================================================
app.post("/api/feedback", (req, res) => {
  const { rating, comment } = req.body;

  if (!rating) {
    return res.status(400).json({ error: "Rating is required" });
  }

  console.log("Feedback received:", { rating, comment });

  res.json({ success: true, message: "Feedback saved successfully" });
});

// ======================================================================
// START SERVER
// ======================================================================
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
