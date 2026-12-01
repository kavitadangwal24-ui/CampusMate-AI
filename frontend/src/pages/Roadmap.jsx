
import { useState, useEffect } from "react";

import {
  Map,
  CheckCircle2,
  Circle,
  Clock,
  Target,
  Trophy,
  ChevronDown,
  ChevronUp
} from "lucide-react";

import roadmapService from "../features/roadmap/roadmapService";
import ThemeToggle from "../components/common/ThemeToggle";

import "./Roadmap.css";

const initialRoadmap = [
  {
    id: 1,
    title: "Web Development Fundamentals",
    duration: "2 Weeks",
    description: "Build a strong foundation for web development.",
    topics: [
      "HTML Basics and Semantic Elements",
      "CSS Fundamentals and Responsive Design",
      "JavaScript Basics",
      "DOM Manipulation"
    ]
  },
  {
    id: 2,
    title: "Frontend Development",
    duration: "3 Weeks",
    description: "Learn to create interactive user interfaces.",
    topics: [
      "React Fundamentals",
      "Components and Props",
      "React Hooks",
      "React Router and Redux"
    ]
  },
  {
    id: 3,
    title: "Backend Development",
    duration: "3 Weeks",
    description: "Understand servers, APIs and databases.",
    topics: [
      "Node.js Fundamentals",
      "Express.js and REST APIs",
      "MongoDB Basics",
      "Authentication and Authorization"
    ]
  },
  {
    id: 4,
    title: "Full Stack Projects",
    duration: "2 Weeks",
    description: "Apply your knowledge by building projects.",
    topics: [
      "Build a Full Stack Application",
      "Connect Frontend with Backend",
      "Add Authentication",
      "Deploy Your Project"
    ]
  },
  {
    id: 5,
    title: "Interview Preparation",
    duration: "2 Weeks",
    description: "Prepare for technical interviews and placements.",
    topics: [
      "JavaScript Interview Questions",
      "React and Node.js Questions",
      "Data Structures Basics",
      "Mock Interview Practice"
    ]
  }
];

function Roadmap() {
  const [roadmap] = useState(initialRoadmap);
  const [expanded, setExpanded] = useState(1);
  const [completedTopics, setCompletedTopics] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadRoadmap = async () => {
      try {
        const data = await roadmapService.getRoadmap();

        setCompletedTopics(
          data.roadmap?.completedTopics || []
        );
      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load your roadmap progress."
        );
      } finally {
        setLoading(false);
      }
    };

    loadRoadmap();
  }, []);

  const totalTopics = roadmap.reduce(
    (total, phase) => total + phase.topics.length,
    0
  );

  const progress = Math.round(
    (completedTopics.length / totalTopics) * 100
  );

  const toggleTopic = async (phaseId, topic) => {
    const key = `${phaseId}-${topic}`;

    const updatedTopics = completedTopics.includes(key)
      ? completedTopics.filter((item) => item !== key)
      : [...completedTopics, key];

    setCompletedTopics(updatedTopics);
    setSaving(true);
    setError("");

    try {
      await roadmapService.updateRoadmap({
        completedTopics: updatedTopics
      });
    } catch (err) {
      setCompletedTopics(completedTopics);

      setError(
        err.response?.data?.message ||
        "Unable to save your progress."
      );
    } finally {
      setSaving(false);
    }
  };

  const completedInPhase = (phase) =>
    phase.topics.filter((topic) =>
      completedTopics.includes(`${phase.id}-${topic}`)
    ).length;

  if (loading) {
    return (
      <div className="roadmap-page">
        <div className="roadmap-loading">
          <ThemeToggle />
          <p>Loading your learning roadmap...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="roadmap-page">

      {/* HEADER */}
      <header className="roadmap-header">

        <div>
          <span className="roadmap-label">
            YOUR LEARNING JOURNEY
          </span>

          <h1>Personalized Learning Roadmap</h1>

          <p>
            Follow your path, complete milestones and grow your skills.
          </p>
        </div>

        <div className="roadmap-header-actions">
          <ThemeToggle />
          <div className="roadmap-header-icon">
            <Map size={32} />
          </div>
        </div>

      </header>

      {error && (
        <p className="roadmap-error">{error}</p>
      )}

      {/* OVERVIEW */}
      <section className="roadmap-overview">

        <div className="roadmap-overview-top">

          <div>
            <span>Overall Progress</span>

            <h2>{progress}%</h2>

            <p>
              {completedTopics.length} of {totalTopics} topics completed
            </p>
          </div>

          <div className="roadmap-trophy">
            <Trophy size={30} />
          </div>

        </div>

        <div className="roadmap-progress-track">
          <div
            className="roadmap-progress-fill"
            style={{ width: `${progress}%` }}
          />
        </div>

        <small>
          {saving ? "Saving progress..." : "Progress synced"}
        </small>

      </section>

      {/* LEARNING PATH */}
      <div className="roadmap-section-title">

        <div>
          <h2>Your Learning Path</h2>
          <p>Complete each topic to move forward.</p>
        </div>

        <span className="roadmap-phase-count">
          {roadmap.length} Learning Phases
        </span>

      </div>

      <div className="roadmap-timeline">

        {roadmap.map((phase, index) => {
          const done = completedInPhase(phase);
          const isComplete = done === phase.topics.length;
          const isExpanded = expanded === phase.id;

          return (
            <section
              className="roadmap-phase"
              key={phase.id}
            >

              <div className="phase-number">
                {isComplete ? (
                  <CheckCircle2 size={25} />
                ) : (
                  <span>
                    {String(index + 1).padStart(2, "0")}
                  </span>
                )}
              </div>

              <div className="phase-card">

                <button
                  className="phase-heading"
                  onClick={() =>
                    setExpanded(
                      isExpanded ? null : phase.id
                    )
                  }
                >

                  <div className="phase-info">

                    <span className="phase-duration">
                      <Clock size={13} />
                      {phase.duration}
                    </span>

                    <h3>{phase.title}</h3>

                    <p>{phase.description}</p>

                    <span className="phase-topic-count">
                      {done}/{phase.topics.length} topics completed
                    </span>

                  </div>

                  <div className="phase-expand">
                    {isExpanded ? (
                      <ChevronUp size={21} />
                    ) : (
                      <ChevronDown size={21} />
                    )}
                  </div>

                </button>

                {isExpanded && (
                  <div className="phase-topics">

                    {phase.topics.map((topic) => {
                      const key = `${phase.id}-${topic}`;
                      const isDone = completedTopics.includes(key);

                      return (
                        <button
                          className={`roadmap-topic ${
                            isDone ? "topic-done" : ""
                          }`}
                          key={topic}
                          disabled={saving}
                          onClick={() =>
                            toggleTopic(phase.id, topic)
                          }
                        >

                          {isDone ? (
                            <CheckCircle2 size={19} />
                          ) : (
                            <Circle size={19} />
                          )}

                          <span>{topic}</span>

                        </button>
                      );
                    })}

                  </div>
                )}

              </div>

            </section>
          );
        })}

      </div>

      {/* TIP */}
      <div className="roadmap-tip">

        <Target size={22} />

        <div>
          <h3>Keep Moving Forward!</h3>

          <p>
            Small daily progress creates big results. Complete one topic
            at a time and track your learning journey.
          </p>
        </div>

      </div>

    </div>
  );
}

export default Roadmap;
