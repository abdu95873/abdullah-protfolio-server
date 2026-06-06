import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import authRoutes from "./routes/auth.js";
import connectDB from "./lib/connectDB.js";
import portfolioRoutes from "./routes/portfolio.js";

dotenv.config();

const app = express();

app.use(
  cors({
    origin(origin, callback) {
      const allowed = [
        "http://localhost:5173",
        ...(process.env.CLIENT_URL || "")
          .split(",")
          .map((value) => value.trim())
          .filter(Boolean),
      ];

      if (!origin || allowed.includes(origin)) {
        callback(null, true);
        return;
      }

      callback(null, false);
    },
    credentials: true,
  })
);
app.use(express.json({ limit: "10mb" }));

app.use(async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
});

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);
app.use("/api/portfolio", portfolioRoutes);

app.use((error, _req, res, _next) => {
  console.error(error);
  res.status(500).json({ message: error.message || "Internal server error" });
});

export default app;
