const Task = require("../models/Task");
const { sendEmail } = require("../services/emailService");

/**
 * Create task from AI command
 * details = { description: string, dueDate: Date string, userId: string (optional) }
 */
exports.createTaskFromAI = async (details, res) => {
  try {
    const { description, dueDate, userId } = details;

    if (!description || !dueDate) {
      return res.status(400).json({ error: "Missing description or dueDate" });
    }

    const task = new Task({
      description,
      dueDate: new Date(dueDate),
      userId: userId || null,
    });

    await task.save();

    return res.json({
      message: "✅ Task created successfully",
      data: task,
    });
  } catch (err) {
    console.error("❌ Task creation failed:", err);
    return res.status(500).json({ error: "Failed to create task" });
  }
};

/**
 * Get all tasks (optional filter by user)
 */
exports.getTasks = async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    const tasks = await Task.find(filter).sort({ dueDate: 1 });
    return res.json({ data: tasks });
  } catch (err) {
    console.error("❌ Fetch tasks failed:", err);
    return res.status(500).json({ error: "Failed to fetch tasks" });
  }
};

/**
 * Trigger reminders for due tasks
 * This can be called by cron job or manually via /api/tasks/reminder-trigger
 */
exports.triggerReminders = async (req, res) => {
  try {
    const now = new Date();

    // Find tasks that are due within next minute and still pending
    const dueTasks = await Task.find({
      dueDate: { $lte: now },
      status: "pending",
    });

    if (!dueTasks.length) {
      console.log("⏰ No tasks due at this time");
      if (res) return res.json({ message: "No tasks due" });
      return;
    }

    // Send email reminder for each task
    for (const task of dueTasks) {
      if (task.userId) {
        // Optional: fetch user's email if you have user model
        // const user = await User.findById(task.userId);
        // const userEmail = user.email;
      }
      // For demo, send to a default email
      const emailResult = await sendEmail({
        to: process.env.GMAIL_USER, // Replace with dynamic user email if available
        subject: `Task Reminder: ${task.description}`,
        body: `Reminder: Your task "${task.description}" is due now.`,
      });

      if (emailResult.success) {
        console.log(`📧 Reminder sent for task: ${task.description}`);
        task.status = "completed"; // mark as sent
        await task.save();
      } else {
        console.error(`❌ Failed to send reminder for task: ${task.description}`);
      }
    }

    if (res) return res.json({ message: "Reminders triggered" });
  } catch (err) {
    console.error("❌ Reminder trigger failed:", err);
    if (res) return res.status(500).json({ error: "Failed to trigger reminders" });
  }
};

/**
 * Optional: Manual endpoint to mark task as completed
 */
exports.completeTask = async (req, res) => {
  try {
    const { taskId } = req.body;
    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ error: "Task not found" });

    task.status = "completed";
    await task.save();
    return res.json({ message: "✅ Task marked as completed", data: task });
  } catch (err) {
    console.error("❌ Complete task failed:", err);
    return res.status(500).json({ error: "Failed to complete task" });
  }
};
