
import { useState } from "react";

import {
  BrainCircuit,
  Send,
  Sparkles,
  User,
  GraduationCap,
  Lightbulb,
  BookOpen,
  LoaderCircle,
  AlertCircle
} from "lucide-react";

import mentorService from "../features/mentor/mentorService";
import ThemeToggle from "../components/common/ThemeToggle";

import "./Mentor.css";

function Mentor() {
  const [question, setQuestion] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const suggestions = [
    "Explain React.js in simple words",
    "What is a REST API?",
    "Explain JavaScript promises"
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();

    const userQuestion = question.trim();

    if (!userQuestion || loading) return;

    setQuestion("");
    setError("");
    setLoading(true);

    // Add user question and an empty AI message
    setMessages((prev) => [
      ...prev,
      { role: "user", text: userQuestion },
      { role: "assistant", text: "" }
    ]);

    try {
      await mentorService.askMentor(
        userQuestion,
        (answer) => {
          // Update the latest AI message as chunks arrive
          setMessages((prev) => {
            const updated = [...prev];
            const lastIndex = updated.length - 1;

            if (updated[lastIndex]?.role === "assistant") {
              updated[lastIndex] = {
                ...updated[lastIndex],
                text: answer
              };
            }

            return updated;
          });
        }
      );

    } catch (err) {
      console.error("Mentor Streaming Error:", err);

      setError(
        err.message || "Unable to get an AI response."
      );

      // Remove empty assistant message after an error
      setMessages((prev) => {
        const updated = [...prev];

        if (
          updated.length > 0 &&
          updated[updated.length - 1].role === "assistant" &&
          !updated[updated.length - 1].text
        ) {
          updated.pop();
        }

        return updated;
      });

    } finally {
      setLoading(false);
    }
  };

  const handleSuggestion = (item) => {
    setQuestion(item);
    setError("");
  };

  return (
    <div className="mentor-page">

      <header className="mentor-header">
        <div className="mentor-brand">
          <BrainCircuit size={30} />
          <span>AI Study Mentor</span>
        </div>

        <div className="mentor-header-actions">
          <ThemeToggle />

          <a href="/dashboard" className="mentor-back">
            <GraduationCap size={19} />
            Dashboard
          </a>
        </div>
      </header>

      <main className="mentor-container">

        <section className="mentor-intro">
          <div className="mentor-icon">
            <Sparkles size={32} />
          </div>

          <h1>Your Personal AI Study Mentor</h1>

          <p>
            Ask questions, understand difficult topics,
            and make learning easier with AI.
          </p>
        </section>

        <section className="mentor-chat">

          <div className="mentor-chat-heading">
            <div>
              <BrainCircuit size={22} />
              <h2>Learning Assistant</h2>
            </div>

            <span>AI Mentor</span>
          </div>

          <div className="mentor-messages">

            {messages.length === 0 ? (
              <div className="mentor-empty">

                <div className="mentor-empty-icon">
                  <BookOpen size={35} />
                </div>

                <h3>What would you like to learn today?</h3>

                <p>
                  Ask me anything about programming,
                  mathematics, science, or college subjects.
                </p>

                <div className="mentor-suggestions">
                  {suggestions.map((item) => (
                    <button
                      type="button"
                      key={item}
                      onClick={() => handleSuggestion(item)}
                      disabled={loading}
                    >
                      <Lightbulb size={16} />
                      {item}
                    </button>
                  ))}
                </div>

              </div>
            ) : (
              messages.map((message, index) => (
                <div
                  className={`mentor-message ${message.role}`}
                  key={index}
                >
                  <div className="message-avatar">
                    {message.role === "user" ? (
                      <User size={19} />
                    ) : (
                      <BrainCircuit size={19} />
                    )}
                  </div>

                  <p>
                    {message.text || (
                      loading && index === messages.length - 1 ? (
                        <>
                          <LoaderCircle
                            size={17}
                            className="mentor-loader"
                          />
                          Thinking...
                        </>
                      ) : null
                    )}
                  </p>
                </div>
              ))
            )}

          </div>

          {error && (
            <div className="mentor-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <form
            className="mentor-input-area"
            onSubmit={handleSubmit}
          >
            <input
              type="text"
              placeholder="Ask your study question..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              disabled={loading}
            />

            <button
              type="submit"
              disabled={!question.trim() || loading}
              aria-label="Send question"
            >
              {loading ? (
                <LoaderCircle
                  size={20}
                  className="mentor-loader"
                />
              ) : (
                <Send size={20} />
              )}
            </button>
          </form>

          <p className="mentor-disclaimer">
            <Sparkles size={13} />
            Powered by CampusMate AI
          </p>

        </section>
      </main>
    </div>
  );
}

export default Mentor;
