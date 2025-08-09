const Question = require("../models/Question");
const Result = require("../models/Result");

exports.getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({}, { correctOption: 0 }); // hide answers
    res.json(questions);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Error fetching questions" });
  }
};

exports.submitExam = async (req, res) => {
  try {
    const { answers } = req.body;
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ message: "Invalid answers format" });
    }

    const questions = await Question.find();
    let score = 0;

    answers.forEach((ans) => {
      const question = questions.find(q => q._id.toString() === ans.questionId);
      if (question && ans.selectedOption === question.correctOption) {
        score++;
      }
    });

    const result = new Result({
      userId: req.user.id, // comes from authMiddleware
      score
    });
    await result.save();

    res.json({ score });
  } catch (err) {
    console.error("Error in submitExam:", err);
    res.status(500).json({ message: "Error submitting exam" });
  }
};
