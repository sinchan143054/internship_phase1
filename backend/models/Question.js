const mongoose = require("mongoose");

const questionSchema = new mongoose.Schema({
  domain: String,
  difficulty: String,
  question: String,
  modelAnswer: String
}, { timestamps: true });

module.exports = mongoose.model("Question", questionSchema);
