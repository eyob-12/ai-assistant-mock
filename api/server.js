require('dotenv').config();
const app = require('./app');
const connectDB = require('./config/db');
const cron = require("node-cron");
const taskController = require("./controllers/taskController");

const PORT = process.env.PORT || 5000;

// connect to MongoDB first
connectDB();


// Run every minute (for demo)
cron.schedule("* * * * *", () => {
  console.log("⏰ Running reminder job...");
  taskController.triggerReminders();
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
