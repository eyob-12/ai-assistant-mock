const geminiService = require('../services/geminiService');
const meetingController = require('./meetingController');
const emailController = require('./emailController');
const taskController = require('./taskController');

exports.processCommand = async (req, res) => {
  try {
    const { command } = req.body;
    if (!command) {
      return res.status(400).json({ error: "Command is required" });
    }

    // Step 1: Send command to Gemini
    const parsed = await geminiService.parseCommand(command);

    const { action, details } = parsed;

    // Step 2: Route based on action
    switch (action) {
      case "schedule_meeting":
        return meetingController.createMeetingFromAI(details, res);

      case "send_email":
        return emailController.sendEmailFromAI(details, res);

      case "create_task":
        return taskController.createTaskFromAI(details, res);

      case "send_email":
        return emailController.sendEmailFromAI(details, res);

      case "create_task":
        return taskController.createTaskFromAI(details, res);

      default:
        return res.status(400).json({ error: "Unknown action" });
    }
  } catch (err) {
    console.error("❌ AI command processing error:", err);
    res.status(500).json({ error: "Failed to process command" });
  }
};
