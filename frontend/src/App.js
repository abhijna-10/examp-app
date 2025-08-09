import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import StartExam from "./pages/StartExam";
import ExamPage from "./pages/ExamPage";
import ResultPage from "./pages/ResultPage";
import Navbar from "./components/Navbar";
import "./App.css";

function App() {
  return React.createElement(
    Router,
    null,
    React.createElement(Navbar, null),
    React.createElement(
      "div",
      { className: "container" },
      React.createElement(
        Routes,
        null,
        React.createElement(Route, { path: "/", element: React.createElement(Login) }),
        React.createElement(Route, { path: "/register", element: React.createElement(Register) }),
        React.createElement(Route, { path: "/start-exam", element: React.createElement(StartExam) }),
        React.createElement(Route, { path: "/exam", element: React.createElement(ExamPage) }),
        React.createElement(Route, { path: "/result", element: React.createElement(ResultPage) })
      )
    )
  );
}

export default App;
