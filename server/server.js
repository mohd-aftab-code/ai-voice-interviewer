// Main server file
import express from "express";
import cors from "cors";
import interviewRoutes from "./routes/interview.js";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api", interviewRoutes);

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({ 
    status: "ok", 
    message: "Server is running",
    hasApiKey: !!process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY !== "your_api_key_here"
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
  console.log(`📡 Health check: http://localhost:${PORT}/api/health`);
});
