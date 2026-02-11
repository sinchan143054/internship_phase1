const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema({
  interviewId: mongoose.Schema.Types.ObjectId,
  questionId: mongoose.Schema.Types.ObjectId,
  userAnswer: String,
  aiScore: Number
}, { timestamps: true });

module.exports = mongoose.model("Answer", answerSchema);
