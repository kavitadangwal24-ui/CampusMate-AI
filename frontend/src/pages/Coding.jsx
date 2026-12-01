
import { useEffect, useState } from "react";

import {
  Code2,
  Play,
  RotateCcw,
  History,
  LoaderCircle,
  Save,
  CheckCircle2,
  AlertCircle
} from "lucide-react";

import codingService from "../features/coding/codingService";
import ThemeToggle from "../components/common/ThemeToggle";

import "./Coding.css";

const problems = [
  {
    title: "Reverse a String",
    description: "Write a function to reverse a given string.",
    starterCode: `function reverseString(str) {
  // Write your code here

}

console.log(reverseString("hello"));`
  },
  {
    title: "Find Largest Number",
    description: "Find the largest number in an array.",
    starterCode: `function findLargest(numbers) {
  // Write your code here

}

console.log(findLargest([10, 25, 8, 40]));`
  },
  {
    title: "Check Even or Odd",
    description: "Check whether a number is even or odd.",
    starterCode: `function checkEvenOdd(number) {
  // Write your code here

}

console.log(checkEvenOdd(10));`
  }
];

function Coding() {
  const [problemIndex, setProblemIndex] = useState(0);
  const [language, setLanguage] = useState("javascript");
  const [code, setCode] = useState(problems[0].starterCode);

  const [history, setHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [saving, setSaving] = useState(false);

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const currentProblem = problems[problemIndex];

  const fetchHistory = async () => {
    try {
      setLoadingHistory(true);

      const response = await codingService.getCodingHistory();

      setHistory(response.submissions || []);
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load coding history."
      );
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const handleProblemChange = (index) => {
    setProblemIndex(index);
    setCode(problems[index].starterCode);
    setMessage("");
    setError("");
  };

  const handleReset = () => {
    setCode(currentProblem.starterCode);
    setMessage("");
    setError("");
  };

  const handleSave = async () => {
    if (!code.trim()) {
      setError("Please write some code before saving.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setMessage("");

      await codingService.saveSubmission({
        problemTitle: currentProblem.title,
        language,
        code,
        status: "Attempted"
      });

      setMessage("Coding submission saved successfully!");

      await fetchHistory();
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to save your submission."
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="coding-page">

      {/* HEADER */}
      <header className="coding-header">

        <div>
          <span className="coding-label">CAMPUSMATE AI</span>

          <h1>
            <Code2 size={30} />
            Coding Arena
          </h1>

          <p>
            Practice programming and improve your problem-solving skills.
          </p>
        </div>

        <ThemeToggle />

      </header>

      {/* CODING WORKSPACE */}
      <div className="coding-workspace">

        <aside className="coding-problems">

          <h2>Practice Problems</h2>

          {problems.map((problem, index) => (
            <button
              key={problem.title}
              className={`coding-problem-button ${
                problemIndex === index ? "active" : ""
              }`}
              onClick={() => handleProblemChange(index)}
            >
              <span>Problem {index + 1}</span>
              <strong>{problem.title}</strong>
            </button>
          ))}

        </aside>

        <main className="coding-editor-section">

          <div className="coding-problem-description">
            <h2>{currentProblem.title}</h2>
            <p>{currentProblem.description}</p>
          </div>

          <div className="coding-editor-toolbar">

            <select
              value={language}
              onChange={(event) => setLanguage(event.target.value)}
            >
              <option value="javascript">JavaScript</option>
              <option value="python">Python</option>
              <option value="java">Java</option>
              <option value="cpp">C++</option>
            </select>

            <button onClick={handleReset}>
              <RotateCcw size={16} />
              Reset
            </button>

          </div>

          <textarea
            className="coding-editor"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            spellCheck="false"
            placeholder="Write your code here..."
          />

          <div className="coding-editor-actions">

            <button
              className="coding-save-button"
              onClick={handleSave}
              disabled={saving}
            >
              {saving ? (
                <LoaderCircle
                  className="coding-spinner"
                  size={17}
                />
              ) : (
                <Save size={17} />
              )}

              {saving ? "Saving..." : "Save Submission"}
            </button>

            <button
              className="coding-run-button"
              disabled
              title="Secure code execution will be added later"
            >
              <Play size={17} />
              Run Code (Coming Soon)
            </button>

          </div>

          {message && (
            <p className="coding-success">
              <CheckCircle2 size={17} />
              {message}
            </p>
          )}

          {error && (
            <p className="coding-error">
              <AlertCircle size={17} />
              {error}
            </p>
          )}

        </main>

      </div>

      {/* SUBMISSION HISTORY */}
      <section className="coding-history">

        <div className="coding-history-heading">

          <h2>
            <History size={21} />
            Submission History
          </h2>

          <span>{history.length} submissions</span>

        </div>

        {loadingHistory ? (

          <p className="coding-history-message">
            <LoaderCircle
              className="coding-spinner"
              size={18}
            />
            Loading history...
          </p>

        ) : history.length === 0 ? (

          <p className="coding-history-message">
            No submissions yet. Save your first coding attempt!
          </p>

        ) : (

          <div className="coding-history-list">

            {history.map((item) => (
              <article
                className="coding-history-card"
                key={item._id}
              >

                <div>
                  <h3>{item.problemTitle}</h3>

                  <p>
                    {item.language.toUpperCase()} ·{" "}
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>

                <span className="coding-attempted">
                  {item.status}
                </span>

              </article>
            ))}

          </div>

        )}

      </section>

    </div>
  );
}

export default Coding;
