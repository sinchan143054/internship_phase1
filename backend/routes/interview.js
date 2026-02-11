const express = require("express");
const Interview = require("../models/Interview");
const Question = require("../models/Question");
const router = express.Router();

router.post("/start", async (req, res) => {
  try {
    const { userId, domain, difficulty } = req.body;

    const questions = await Question.find({ domain, difficulty }).limit(5);
    if (!questions.length)
      return res.status(400).json({ message: "No questions found" });

    const interview = await Interview.create({
      userId,
      domain,
      difficulty,
      questionIds: questions.map(q => q._id)
    });

    res.status(201).json({
      interviewId: interview._id,
      question: questions[0]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
