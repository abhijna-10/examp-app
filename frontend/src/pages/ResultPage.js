import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();

  const score = location.state && location.state.score;

  if (score === undefined) {
    return React.createElement(
      "div",
      { style: { textAlign: "center", marginTop: "50px" } },
      React.createElement("h2", null, "No result found"),
      React.createElement("p", null, "Please complete the exam first."),
      React.createElement(
        "button",
        { onClick: function () { navigate("/"); } },
        "Go to Home"
      )
    );
  }

  return React.createElement(
    "div",
    { style: { textAlign: "center", marginTop: "50px" } },
    React.createElement("h2", null, "Exam Completed!"),
    React.createElement("h3", null, "Your Score: " + score),
    React.createElement(
      "button",
      { onClick: function () { navigate("/"); } },
      "Go to Home"
    )
  );
}

export default ResultPage;
