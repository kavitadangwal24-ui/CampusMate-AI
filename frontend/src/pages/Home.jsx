
import { Link } from "react-router-dom";

import {
  GraduationCap,
  BrainCircuit,
  Code2,
  Calculator,
  FileText,
  Mic,
  Route,
  ArrowRight,
  Sparkles
} from "lucide-react";

import ThemeToggle from "../components/common/ThemeToggle";
import "../App.css";

const features = [
  {
    icon: BrainCircuit,
    title: "AI Study Mentor",
    description: "Get instant explanations and personalized study guidance."
  },
  {
    icon: Code2,
    title: "Coding Arena",
    description: "Practice programming and improve your problem-solving skills."
  },
  {
    icon: Calculator,
    title: "Aptitude Arena",
    description: "Prepare for placement aptitude tests with regular practice."
  },
  {
    icon: FileText,
    title: "AI Notes Maker",
    description: "Turn your study material into clear and useful notes."
  },
  {
    icon: Mic,
    title: "Mock Interview",
    description: "Practice interview questions and build your confidence."
  },
  {
    icon: Route,
    title: "Learning Roadmap",
    description: "Follow a learning path based on your current skill level."
  }
];

function Home() {
  return (
    <div className="app">

      {/* NAVBAR */}
      <nav className="navbar">

        <Link to="/" className="logo">
          <GraduationCap />
          CampusMate <span>AI</span>
        </Link>

        <div className="nav-links">

          <a href="#features">Features</a>
          <a href="#about">About</a>

          <ThemeToggle />

          <Link to="/login">Login</Link>

          <Link to="/register" className="nav-button">
            Get Started
          </Link>

        </div>

      </nav>

      <main>

        {/* HERO SECTION */}
        <section className="hero">

          <div className="hero-content">

            <div className="hero-tag">
              <Sparkles size={16} />
              Your AI-powered student companion
            </div>

            <h1>
              Learn Smarter.
              <br />
              Practice <span>Better.</span>
              <br />
              Grow Faster.
            </h1>

            <p>
              One platform for AI learning, coding practice,
              aptitude preparation and interview readiness.
              Build your skills and prepare for your future.
            </p>

            <div className="hero-actions">

              <Link to="/register" className="primary-button">
                Get Started <ArrowRight size={18} />
              </Link>

              <a href="#features" className="secondary-button">
                Explore Features
              </a>

            </div>

          </div>

          <div className="hero-visual">

            <div className="floating-card">

              <div className="floating-icon">
                <BrainCircuit size={28} />
              </div>

              <h3>Your Learning Journey</h3>

              <p>Small steps. Big achievements.</p>

              <div className="progress-track">
                <div className="progress-fill" />
              </div>

              <span>Keep learning every day!</span>

            </div>

          </div>

        </section>

        {/* FEATURES SECTION */}
        <section className="features-section" id="features">

          <div className="section-heading">

            <span>WHAT YOU GET</span>

            <h2>Everything You Need to Grow</h2>

            <p>
              Powerful tools designed to make your college
              learning journey easier and smarter.
            </p>

          </div>

          <div className="features-grid">

            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <div
                  className="feature-card"
                  key={feature.title}
                >

                  <div className="feature-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{feature.title}</h3>

                  <p>{feature.description}</p>

                </div>
              );
            })}

          </div>

        </section>

        {/* ABOUT SECTION */}
        <section className="about-section" id="about">

          <span>ABOUT CAMPUSMATE AI</span>

          <h2>Your growth, all in one place.</h2>

          <p>
            CampusMate AI brings learning, practice and
            placement preparation together in one platform.
            Whether you are a beginner or an advanced learner,
            your next step starts here.
          </p>

          <Link to="/register" className="primary-button">
            Start Your Journey <ArrowRight size={18} />
          </Link>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="home-footer">
        <p>
          © 2026 CampusMate AI. Learn Smarter. Grow Faster.
        </p>
      </footer>

    </div>
  );
}

export default Home;
