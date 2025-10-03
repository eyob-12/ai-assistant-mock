const express = require("express");
const userRoutes = require('./routes/userRoutes');
const aiRoutes = require('./routes/aiRoutes')
const emailRoutes = require("./routes/emailRoutes");
const taskRoutes = require("./routes/taskRoutes");
const cors = require("cors");

require("dotenv").config();

const app = express();

// Middleware
app.use(express.json());

// Enable CORS for all origins (for development)
app.use(cors());
// Routes
app.use("/api/tasks", taskRoutes);
app.use("/api/email", emailRoutes);
app.use('/api', aiRoutes);
app.use('/api/users', userRoutes);
// Test route
app.get("/", (req, res) => {
  res.send("🚀 AI Assistant Backend is running...");
});

app.get('/api/test', (req, res) => {
  res.send("✅ Test route works");
});
app.use((req, res) => {
  res.status(404).json({ message: "Route not found", path: req.originalUrl });
});


module.exports = app;
