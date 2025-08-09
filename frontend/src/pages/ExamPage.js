import React, { useState, useEffect } from "react";

function ExamPage() {
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({});
  const [score, setScore] = useState(null);

  useEffect(function () {
    fetch("http://localhost:5000/api/exam/questions", {
      headers: {
        Authorization: "Bearer " + localStorage.getItem("token")
      }
    })
      .then(function (res) { return res.json(); })
      .then(function (data) { setQuestions(data); })
      .catch(function (err) {
        console.error(err);
        alert("Failed to load questions.");
      });
  }, []);

  function selectOption(questionId, option) {
    setAnswers(function (prev) {
      var updated = { ...prev };
      updated[questionId] = option;
      return updated;
    });
  }

  function submitExam() {
    var payload = {
      answers: Object.keys(answers).map(function (qId) {
        return { questionId: qId, selectedOption: answers[qId] };
      })
    };

    fetch("http://localhost:5000/api/exam/submit", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + localStorage.getItem("token")
      },
      body: JSON.stringify(payload)
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        if (data.score !== undefined) {
          setScore(data.score);
        } else {
          alert(data.message || "Failed to submit exam. Please try again.");
        }
      })
      .catch(function (err) {
        console.error(err);
        alert("Failed to submit exam. Please try again.");
      });
  }

  return React.createElement(
    "div",
    { style: { padding: "20px", fontFamily: "Arial" } },
    React.createElement("h2", null, "Exam Page"),
    score !== null
      ? React.createElement("h3", null, "Your Score: " + score + "/" + questions.length)
      : questions.map(function (q, idx) {
          return React.createElement(
            "div",
            {
              key: q._id,
              style: {
                background: "#222",
                color: "white",
                padding: "15px",
                borderRadius: "10px",
                marginBottom: "20px"
              }
            },
            React.createElement("h4", null, (idx + 1) + ". " + q.questionText),
            q.options.map(function (opt, optIdx) {
              var isSelected = answers[q._id] === opt;
              return React.createElement(
                "div",
                {
                  key: optIdx,
                  onClick: function () { selectOption(q._id, opt); },
                  style: {
                    padding: "10px",
                    marginTop: "5px",
                    background: isSelected ? "#ff69b4" : "#444",
                    color: "white",
                    borderRadius: "5px",
                    cursor: "pointer"
                  }
                },
                opt
              );
            })
          );
        }),
    score === null &&
      React.createElement(
        "button",
        {
          onClick: submitExam,
          style: {
            padding: "10px 20px",
            background: "pink",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer"
          }
        },
        "Submit"
      )
  );
}

export default ExamPage;
