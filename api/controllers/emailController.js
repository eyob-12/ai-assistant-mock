const { sendEmail } = require("../services/emailService");
const Email = require("../models/Email");

exports.sendEmailFromAI = async (details, res) => {
  try {
    const { to, subject, body } = details;

    // Send email via service
    const result = await sendEmail({ to, subject, body });

    // Save to DB (optional)
    const email = new Email({ to, subject, body, status: result.success ? "sent" : "failed" });
    await email.save();

    if (result.success) {
      return res.json({ message: "✅ Email sent successfully", data: email });
    } else {
      return res.status(500).json({ error: result.error });
    }
  } catch (err) {
    console.error("❌ Email controller error:", err);
    return res.status(500).json({ error: "Failed to send email" });
  }
};
