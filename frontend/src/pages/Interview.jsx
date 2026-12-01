
import { useState } from "react";

import {
  BrainCircuit,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  RotateCcw,
  Save
} from "lucide-react";

import interviewService from "../features/interview/interviewService";
import ThemeToggle from "../components/common/ThemeToggle";

import "./Interview.css";

const questions = [
  {
    category: "Technical",
    question: "What is the difference between HTML, CSS and JavaScript?"
  },
  {
    category: "Technical",
    question: "What is React and why do we use it?"
  },
  {
    category: "Technical",
    question: "What is the difference between let, const and var?"
  },
  {
    category: "HR",
    question: "Tell me about yourself."
  },
  {
    category: "HR",
    question: "Why should we hire you?"
  }
];

function Interview() {
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState({});
  const [completed, setCompleted] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [savedCount, setSavedCount] = useState(0);

  const question = questions[current];
  const progress = ((current + 1) / questions.length) * 100;

  const handleAnswer = (value) => {
    setAnswers((prev) => ({
      ...prev,
      [current]: value
    }));
  };

  const handleNext = () => {
    if (current < questions.length - 1) {
      setCurrent((prev) => prev + 1);
    } else {
      setCompleted(true);
    }
  };

  const handlePrevious = () => {
    if (current > 0) {
      setCurrent((prev) => prev - 1);
    }
  };

  const handleFinish = async () => {
    try {
      setSaving(true);
      setError("");

      const answeredQuestions = questions
        .map((item, index) => ({
          ...item,
          answer: answers[index] || ""
        }))
        .filter((item) => item.answer.trim());

      for (const item of answeredQuestions) {
        await interviewService.saveInterview({
          category: item.category,
          question: item.question,
          answer: item.answer
        });
      }

      setSavedCount(answeredQuestions.length);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save interview answers."
      );
    } finally {
      setSaving(false);
    }
  };

  const restartInterview = () => {
    setCurrent(0);
    setAnswers({});
    setCompleted(false);
    setSavedCount(0);
    setError("");
  };

  if (completed) {
    return (
      <div className="interview-page">

        <div className="interview-complete">

          <div className="interview-complete-theme">
            <ThemeToggle />
          </div>

          <CheckCircle size={55} />

          <h1>Interview Completed!</h1>

          <p>
            You have completed your mock interview session.
          </p>

          <div className="interview-result">

            <strong>
              {Object.values(answers).filter((a) => a.trim()).length}
            </strong>

            <span>Questions Answered</span>

          </div>

          {savedCount > 0 && (
            <p>{savedCount} answers saved successfully.</p>
          )}

          {error && (
            <p className="interview-error">{error}</p>
          )}

          <button
            className="interview-next-btn"
            onClick={handleFinish}
            disabled={saving || savedCount > 0}
          >
            <Save size={17} />

            {saving
              ? "Saving Answers..."
              : savedCount > 0
              ? "Answers Saved"
              : "Save My Answers"}
          </button>

          <button
            className="interview-restart-btn"
            onClick={restartInterview}
          >
            <RotateCcw size={17} />
            Restart Interview
          </button>

        </div>

      </div>
    );
  }

  return (
    <div className="interview-page">

      {/* HEADER */}
      <header className="interview-header">

        <div>
          <span className="interview-label">
            PRACTICE MAKES PERFECT
          </span>

          <h1>Mock Interview Studio</h1>

          <p>
            Build confidence with interview practice.
          </p>
        </div>

        <div className="interview-header-actions">
          <ThemeToggle />
          <BrainCircuit size={38} />
        </div>

      </header>

      {/* INTERVIEW CARD */}
      <div className="interview-card">

        <div className="interview-progress">

          <span>
            Question {current + 1} of {questions.length}
          </span>

          <span>
            {Math.round(progress)}% Complete
          </span>

        </div>

        <div className="interview-progress-bar">
          <div style={{ width: `${progress}%` }} />
        </div>

        <span className="interview-category">
          {question.category}
        </span>

        <h2>{question.question}</h2>

        <textarea
          value={answers[current] || ""}
          onChange={(e) => handleAnswer(e.target.value)}
          placeholder="Write your answer here..."
          rows={8}
        />

        {error && (
          <p className="interview-error">{error}</p>
        )}

        <div className="interview-actions">

          <button
            className="interview-prev-btn"
            onClick={handlePrevious}
            disabled={current === 0}
          >
            <ChevronLeft size={18} />
            Previous
          </button>

          <button
            className="interview-next-btn"
            onClick={handleNext}
          >
            {current === questions.length - 1
              ? "Finish Interview"
              : "Next Question"}

            <ChevronRight size={18} />
          </button>

        </div>

      </div>

    </div>
  );
}

export default Interview;
