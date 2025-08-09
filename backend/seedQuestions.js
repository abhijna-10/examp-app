// seedQuestions.js
require("dotenv").config();
const mongoose = require("mongoose");
const Question = require("./models/Question");
const connectDB = require("./config/db");

const run = async () => {
  await connectDB();
  await Question.deleteMany();
  await Question.insertMany([
    {
      questionText: "What is 2+2?",
      options: ["3", "4", "5", "6"],
      correctAnswer: 1
    },
    {
      questionText: "Capital of France?",
      options: ["Berlin", "London", "Paris", "Madrid"],
      correctAnswer: 2
    }
  ]);
  console.log("Questions added");
  process.exit();
};

run();
