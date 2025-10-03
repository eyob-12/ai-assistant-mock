const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

router.post("/", taskController.createTaskFromAI); // manual creation
router.get("/", taskController.getTasks);
router.post("/reminder-trigger", taskController.triggerReminders);
router.post("/complete", taskController.completeTask);

module.exports = router;
