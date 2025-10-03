const express = require("express");
const router = express.Router();
const emailController = require("../controllers/emailController");

// Manual endpoint for testing
router.post("/", (req, res) => emailController.sendEmailFromAI(req.body, res));

module.exports = router;
