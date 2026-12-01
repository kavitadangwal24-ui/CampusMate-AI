
import { useEffect, useState } from "react";
import {
  Calculator,
  GraduationCap,
  Brain,
  BookOpen,
  CheckCircle,
  XCircle,
  Trophy,
  ArrowRight,
  RotateCcw,
  History,
  LoaderCircle
} from "lucide-react";

import aptitudeService from "../features/aptitude/aptitudeService";
import "./Aptitude.css";

const questions = [
  {
    category: "Quantitative Aptitude",
    apiCategory: "Quantitative",
    question: "What is 25% of 200?",
    options: ["25", "40", "50", "75"],
    answer: "50",
    explanation: "25% of 200 = (25 / 100) × 200 = 50."
  },
  {
    category: "Logical Reasoning",
    apiCategory: "Logical",
    question: "Find the next number: 2, 4, 8, 16, ?",
    options: ["20", "24", "32", "36"],
    answer: "32",
    explanation: "Each number is multiplied by 2. So 16 × 2 = 32."
  },
  {
    category: "Verbal Ability",
    apiCategory: "Verbal",
    question: "Choose the synonym of 'Happy'.",
    options: ["Sad", "Joyful", "Angry", "Weak"],
    answer: "Joyful",
    explanation: "Joyful means feeling or expressing great happiness."
  },
  {
    category: "Quantitative Aptitude",
    apiCategory: "Quantitative",
    question: "A person travels 60 km in 2 hours. What is the speed?",
    options: ["20 km/h", "25 km/h", "30 km/h", "40 km/h"],
    answer: "30 km/h",
    explanation: "Speed = Distance / Time = 60 / 2 = 30 km/h."
  },
  {
    category: "Logical Reasoning",
    apiCategory: "Logical",
    question: "Which one is different?",
    options: ["Apple", "Mango", "Carrot", "Banana"],
    answer: "Carrot",
    explanation: "Carrot is a vegetable; the others are fruits."
  }
];

function Aptitude() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [score, setScore] = useState(0);
  const [submitted, setSubmitted] = useState(false);
  const [finished, setFinished] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState("");
  const [saveError, setSaveError] = useState("");

  const [history, setHistory] = useState([]);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");

  const question = questions[currentQuestion];

  const fetchHistory = async () => {
    try {
      setHistoryLoading(true);
      setHistoryError("");

      const response = await aptitudeService.getAptitudeHistory();
      setHistory(response.results || []);
    } catch (error) {
      setHistoryError(
        error.response?.data?.message ||
        "Unable to load quiz history."
      );
    } finally {
      setHistoryLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleSubmit = () => {
    if (!selectedAnswer || submitted) return;

    if (selectedAnswer === question.answer) {
      setScore((prev) => prev + 1);
    }

    setSubmitted(true);
  };

  const handleNext = async () => {
    if (currentQuestion === questions.length - 1) {
      const finalScore =
        score + (selectedAnswer === question.answer ? 1 : 0);

      setFinished(true);
      setSaving(true);
      setSaveMessage("");
      setSaveError("");

      const categoryCounts = questions.reduce((counts, item) => {
        counts[item.apiCategory] =
          (counts[item.apiCategory] || 0) + 1;
        return counts;
      }, {});

      const mainCategory = Object.entries(categoryCounts)
        .sort((a, b) => b[1] - a[1])[0][0];

      try {
        await aptitudeService.saveAptitudeResult({
          category: mainCategory,
          totalQuestions: questions.length,
          correctAnswers: finalScore
        });

        setSaveMessage("Your quiz result has been saved successfully!");
        await fetchHistory();
      } catch (error) {
        setSaveError(
          error.response?.data?.message ||
          "Unable to save result. Please try again later."
        );
      } finally {
        setSaving(false);
      }

      return;
    }

    setCurrentQuestion((prev) => prev + 1);
    setSelectedAnswer("");
    setSubmitted(false);
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer("");
    setScore(0);
    setSubmitted(false);
    setFinished(false);
    setSaveMessage("");
    setSaveError("");
  };

  const percentage = Math.round((score / questions.length) * 100);

  return (
    <div className="aptitude-page">
      <header className="aptitude-header">
        <div className="aptitude-brand">
          <Calculator size={28} />
          <span>Aptitude Arena</span>
        </div>

        <a href="/dashboard" className="aptitude-back">
          <GraduationCap size={19} />
          Dashboard
        </a>
      </header>

      <main className="aptitude-container">
        <section className="aptitude-intro">
          <div className="aptitude-icon">
            <Brain size={32} />
          </div>

          <h1>Test Your Thinking Skills</h1>

          <p>
            Practice aptitude questions and improve
            your problem-solving abilities.
          </p>
        </section>

        {!finished ? (
          <section className="quiz-card">
            <div className="quiz-top">
              <div>
                <span className="quiz-category">
                  {question.category}
                </span>
                <h2>Question {currentQuestion + 1}</h2>
              </div>

              <span className="quiz-count">
                {currentQuestion + 1}/{questions.length}
              </span>
            </div>

            <div className="quiz-progress">
              <div
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`
                }}
              />
            </div>

            <h3 className="quiz-question">
              {question.question}
            </h3>

            <div className="quiz-options">
              {question.options.map((option, index) => {
                const isCorrect = option === question.answer;
                const isSelected = selectedAnswer === option;

                let optionClass = "";

                if (submitted && isCorrect) {
                  optionClass = "correct";
                } else if (submitted && isSelected && !isCorrect) {
                  optionClass = "incorrect";
                } else if (isSelected) {
                  optionClass = "selected";
                }

                return (
                  <button
                    key={option}
                    className={`quiz-option ${optionClass}`}
                    onClick={() =>
                      !submitted && setSelectedAnswer(option)
                    }
                    disabled={submitted}
                  >
                    <span className="option-number">
                      {String.fromCharCode(65 + index)}
                    </span>

                    {option}

                    {submitted && isCorrect && (
                      <CheckCircle size={19} />
                    )}

                    {submitted && isSelected && !isCorrect && (
                      <XCircle size={19} />
                    )}
                  </button>
                );
              })}
            </div>

            {submitted && (
              <div className="quiz-explanation">
                <strong>
                  {selectedAnswer === question.answer
                    ? "Correct Answer!"
                    : "Incorrect Answer"}
                </strong>

                <p>{question.explanation}</p>
              </div>
            )}

            <div className="quiz-actions">
              {!submitted ? (
                <button
                  className="quiz-submit"
                  onClick={handleSubmit}
                  disabled={!selectedAnswer}
                >
                  Submit Answer
                  <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  className="quiz-submit"
                  onClick={handleNext}
                >
                  {currentQuestion === questions.length - 1
                    ? "View Result"
                    : "Next Question"}
                  <ArrowRight size={18} />
                </button>
              )}
            </div>
          </section>
        ) : (
          <section className="quiz-result">
            <div className="result-icon">
              <Trophy size={38} />
            </div>

            <h2>Quiz Completed!</h2>

            <p>Great job! Here is your performance.</p>

            <div className="result-score">
              <strong>{score}/{questions.length}</strong>
              <span>Correct Answers</span>
            </div>

            <div className="result-percentage">
              {percentage}% Score
            </div>

            {saving && (
              <p>
                <LoaderCircle size={17} className="aptitude-spinner" />
                Saving your result...
              </p>
            )}

            {saveMessage && (
              <p className="aptitude-save-success">{saveMessage}</p>
            )}

            {saveError && (
              <p className="aptitude-save-error">{saveError}</p>
            )}

            <button onClick={restartQuiz} disabled={saving}>
              <RotateCcw size={18} />
              Try Again
            </button>
          </section>
        )}

        {/* Quiz History */}
        <section className="aptitude-history">
          <div className="aptitude-history-heading">
            <History size={22} />
            <h2>Quiz History</h2>
          </div>

          {historyLoading ? (
            <p>
              <LoaderCircle size={17} className="aptitude-spinner" />
              Loading history...
            </p>
          ) : historyError ? (
            <p className="aptitude-save-error">{historyError}</p>
          ) : history.length === 0 ? (
            <p>No previous quiz attempts yet. Complete a quiz to see your history.</p>
          ) : (
            <div className="aptitude-history-list">
              {history.map((item) => (
                <div className="aptitude-history-card" key={item._id}>
                  <div>
                    <strong>{item.category} Aptitude</strong>
                    <p>
                      {new Date(item.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <div className="aptitude-history-score">
                    <strong>
                      {item.correctAnswers}/{item.totalQuestions}
                    </strong>
                    <span>{item.percentage}%</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <div className="aptitude-footer">
          <BookOpen size={19} />
          Learn something new with every question.
        </div>
      </main>
    </div>
  );
}

export default Aptitude;
