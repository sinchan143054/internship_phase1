const mongoose = require("mongoose");

const interviewSchema = new mongoose.Schema({
  userId: String,
  domain: String,
  difficulty: String,
  questionIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Question" }],
  currentQuestionIndex: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Interview", interviewSchema);
