const express = require("express");
const router = express.Router();
const { getQuestions, submitExam } = require("../controllers/examController");
const authMiddleware = require("../middleware/authMiddleware");

router.get("/questions", authMiddleware, getQuestions);
router.post("/submit", authMiddleware, submitExam);

module.exports = router;
