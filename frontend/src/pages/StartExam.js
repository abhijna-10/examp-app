import React from "react";
import { useNavigate } from "react-router-dom";

function StartExam() {
  const navigate = useNavigate();

  const startExam = () => {
    navigate("/exam");
  };

  return (
    <div className="start-exam">
      <h2>Welcome to the Exam</h2>
      <button onClick={startExam}>Start Now</button>
    </div>
  );
}

export default StartExam;
