const express = require("express");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./auth");
const courseRoutes = require("./course");
const achievementRoutes = require("./achievement");
const progressRoutes = require("./progress");
const assessmentRoutes = require("./assessment");
const aiRoutes = require("./ai");
const { requireAuth } = require("./middleware/auth");
const db = require("./db");

const app = express();

// Trust Railway / reverse proxy headers for accurate client IP in rate limiting
app.set("trust proxy", 1);

// Security headers
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("X-XSS-Protection", "1; mode=block");
  next();
});

// CORS allowlist
const allowedOrigins = [
  "http://localhost:5173",
  "http://127.0.0.1:5173",
  "https://skill-forge-pi-two.vercel.app",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, false);
    },
    credentials: true,
  })
);

app.use(express.json({ limit: "1mb" }));

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "ok",
    service: "SkillForge Backend API",
    version: "2.0.0",
  });
});

// API Routes
app.use("/api/auth", authRoutes);
app.use("/api/courses", courseRoutes);
app.use("/api/achievements", achievementRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/assessment", assessmentRoutes);
app.use("/api/ai", aiRoutes);

// Authenticated self endpoint (replaces insecure public GET /api/users dump)
app.get("/api/users/me", requireAuth, (req, res) => {
  db.query(
    "SELECT user_id, name, email FROM users WHERE user_id = ?",
    [req.user.userId],
    (err, result) => {
      if (err) {
        return res.status(500).json({ message: "Error fetching user profile" });
      }
      if (!result.length) {
        return res.status(404).json({ message: "User not found" });
      }
      return res.json({ user: result[0] });
    }
  );
});

// 404 handler for unknown API routes
app.use((req, res) => {
  res.status(404).json({ message: "API route not found" });
});

// Centralized error handler
app.use((err, req, res, _next) => {
  console.error("Unhandled Server Error:", err);
  res.status(500).json({ message: "Internal server error" });
});

const PORT = process.env.PORT || 5001;

app.listen(PORT, () => {
  console.log(`SkillForge Backend listening on port ${PORT}`);
});
