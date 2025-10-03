// services/geminiService.js
const chrono = require('chrono-node');

/**
 * Mock Gemini parser (improved)
 * - returns consistent keys (dueDate, datetime)
 * - removes parsed time text from description
 * - falls back to safe defaults
 */
exports.parseCommand = async (command) => {
  console.log('🧠 Parsing command with Gemini (mock):', command);

  const lower = command.toLowerCase();

  // --- Meetings ---
  if (lower.includes('meeting')) {
    // try to parse date/time
    const results = chrono.parse(command);
    const dt = results.length ? results[0].start.date() : null;
    const datetime = dt ? dt.toISOString() : new Date(Date.now() + 60 * 60 * 1000).toISOString(); // fallback 1hr

    // extract participants simple heuristic: "with X and Y"
    const withMatch = command.match(/with (.+?)(?: at | on | tomorrow|$)/i);
    let participants = [];
    if (withMatch && withMatch[1]) {
      // split by "and" or commas
      participants = withMatch[1].split(/,| and /i).map(s => s.trim()).filter(Boolean);
    }

    return {
      action: 'schedule_meeting',
      details: {
        title: command, // could be improved to extract subject
        datetime,
        participants
      }
    };
  }

  // --- Emails ---
  if (lower.includes('email') || lower.includes('send an email') || lower.includes('send email')) {
    // try extract email address
    const emailMatch = command.match(/([\w.+-]+@[\w.-]+\.[A-Za-z]{2,})/);
    const to = emailMatch ? emailMatch[1] : process.env.EMAIL_FROM || 'eyob12.business@gmail.com';

    // simple subject extraction heuristic: "about X" or "regarding X"
    let subject = 'Message from AI Assistant';
    const subjMatch = command.match(/(?:about|regarding|re)\s+(.+)/i);
    if (subjMatch && subjMatch[1]) {
      subject = subjMatch[1].trim();
      // trim trailing words like "tomorrow" if present (remove date text)
      const parsed = chrono.parse(subject);
      if (parsed.length) {
        const timeText = parsed.map(p => p.text).join(' ');
        subject = subject.replace(timeText, '').trim();
      }
    }

    return {
      action: 'send_email',
      details: {
        to,
        subject,
        body: command // keep full command as body for now
      }
    };
  }

  // --- Tasks & Reminders ---
  if (lower.includes('remind') || lower.includes('reminder') || lower.includes('remind me') || lower.includes('task')) {
    // Use chrono to find the first time expression
    const results = chrono.parse(command);
    let dueDate = null;
    let timeText = '';

    if (results.length) {
      dueDate = results[0].start.date();
      timeText = results.map(r => r.text).join(' ');
    }

    // If no date parsed, try to detect "in X minute(s)/hour(s)"
    if (!dueDate) {
      const inMatch = command.match(/in\s+(\d+)\s+(minute|minutes|hour|hours)/i);
      if (inMatch) {
        const num = parseInt(inMatch[1], 10);
        const unit = inMatch[2].toLowerCase();
        if (unit.startsWith('minute')) dueDate = new Date(Date.now() + num * 60 * 1000);
        else if (unit.startsWith('hour')) dueDate = new Date(Date.now() + num * 60 * 60 * 1000);
      }
    }

    // final fallback: 5 minutes from now
    if (!dueDate) dueDate = new Date(Date.now() + 5 * 60 * 1000);

    // Clean description: remove "remind me to" and any detected time text
    let description = command.replace(/remind me to/i, '').replace(/remind me/i, '').trim();
    if (timeText) {
      // remove the first occurrence of timeText from description (case-insensitive)
      const re = new RegExp(timeText.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      description = description.replace(re, '').trim();
    }

    // If description still contains leading "to" (e.g., "to call John"), trim it
    description = description.replace(/^[\s,;:]*to\s+/i, '').trim();

    if (!description) description = 'Untitled Task';

    return {
      action: 'create_task',
      details: {
        description,
        dueDate: dueDate.toISOString() // NOTE: camelCase dueDate (matches Task model)
      }
    };
  }

  // Default unknown
  return { action: 'unknown', details: {} };
};
