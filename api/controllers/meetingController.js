const Meeting = require("../models/Meeting");

// Called when AI detects a "schedule_meeting" action
exports.createMeetingFromAI = async (details, res) => {
  try {
    const { title, datetime, participants } = details;

    const meeting = new Meeting({
      title,
      datetime,
      participants: Array.isArray(participants) ? participants : []
    });

    await meeting.save();

    return res.json({
      message: "✅ Meeting created",
      data: meeting
    });
  } catch (err) {
    console.error("❌ Meeting creation failed:", err);
    return res.status(500).json({ error: "Failed to create meeting" });
  }
};

