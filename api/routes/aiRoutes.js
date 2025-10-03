const express = require('express');
const router = express.Router();
const { processCommand } = require('../controllers/aiController');

// POST /api/command
router.post('/command', processCommand);

module.exports = router;
