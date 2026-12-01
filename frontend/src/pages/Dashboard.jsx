
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

import ProfileCard from "../components/dashboard/ProfileCard";
import ThemeToggle from "../components/common/ThemeToggle";

import dashboardService from "../features/dashboard/dashboardService";
import { logout } from "../features/auth/authSlice";

import {
  GraduationCap,
  LayoutDashboard,
  BrainCircuit,
  Code2,
  Calculator,
  FileText,
  Mic,
  Route,
  Bell,
  LogOut,
  Trophy,
  Target,
  ArrowUpRight,
  LoaderCircle,
  Activity
} from "lucide-react";

import "./Dashboard.css";

const learningTools = [
  {
    title: "AI Study Mentor",
    description: "Ask questions and understand difficult topics.",
    icon: BrainCircuit,
    path: "/mentor"
  },
  {
    title: "Coding Arena",
    description: "Practice coding and solve programming problems.",
    icon: Code2,
    path: "/coding"
  },
  {
    title: "Aptitude Arena",
    description: "Improve logical reasoning and aptitude skills.",
    icon: Calculator,
    path: "/aptitude"
  },
  {
    title: "AI Notes Maker",
    description: "Generate organized notes from your study material.",
    icon: FileText,
    path: "/notes"
  },
  {
    title: "Mock Interview",
    description: "Prepare for technical and HR interviews.",
    icon: Mic,
    path: "/interview"
  },
  {
    title: "Learning Roadmap",
    description: "Follow your personalized learning journey.",
    icon: Route,
    path: "/roadmap"
  }
];

function Dashboard() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const [stats, setStats] = useState({
    notesCreated: 0,
    interviewsCompleted: 0,
    aptitudeAttempts: 0,
    topicsCompleted: 0,
    totalActivities: 0
  });

  const [loadingStats, setLoadingStats] = useState(true);
  const [statsError, setStatsError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoadingStats(true);
        setStatsError("");

        const response = await dashboardService.getDashboardStats();

        setStats(response.stats);
      } catch (error) {
        setStatsError(
          error.response?.data?.message ||
          "Unable to load dashboard statistics."
        );
      } finally {
        setLoadingStats(false);
      }
    };

    fetchStats();
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  const statCards = [
    {
      label: "Notes Created",
      value: stats.notesCreated,
      description: "Your saved study notes",
      icon: FileText,
      color: "purple"
    },
    {
      label: "Interviews Completed",
      value: stats.interviewsCompleted,
      description: "Your interview practice sessions",
      icon: Trophy,
      color: "orange"
    },
    {
      label: "Aptitude Attempts",
      value: stats.aptitudeAttempts,
      description: "Your completed aptitude quizzes",
      icon: Calculator,
      color: "blue"
    },
    {
      label: "Topics Completed",
      value: stats.topicsCompleted,
      description: "Your roadmap progress",
      icon: Target,
      color: "pink"
    },
    {
      label: "Total Activities",
      value: stats.totalActivities,
      description: "Your learning activities",
      icon: Activity,
      color: "purple"
    }
  ];

  return (
    <div className="dashboard-layout">

      {/* SIDEBAR */}
      <aside className="dashboard-sidebar">

        <Link to="/" className="dashboard-logo">
          <GraduationCap size={27} />
          <span>CampusMate <b>AI</b></span>
        </Link>

        <p className="sidebar-label">MAIN MENU</p>

        <Link to="/dashboard" className="sidebar-link active">
          <LayoutDashboard size={19} />
          Dashboard
        </Link>

        <p className="sidebar-label">LEARNING TOOLS</p>

        {learningTools.map((tool) => {
          const Icon = tool.icon;

          return (
            <Link
              to={tool.path}
              className="sidebar-link"
              key={tool.title}
            >
              <Icon size={19} />
              {tool.title}
            </Link>
          );
        })}

        <Link to="/profile" className="sidebar-link">
          <GraduationCap size={19} />
          My Profile
        </Link>

        <button
          className="sidebar-logout"
          onClick={handleLogout}
        >
          <LogOut size={19} />
          Logout
        </button>

      </aside>

      {/* MAIN DASHBOARD */}
      <main className="dashboard-main">

        <ProfileCard />

        {/* HEADER */}
        <header className="dashboard-header">

          <div>
            <h1>Dashboard</h1>
            <p>Welcome back! Ready to learn something new?</p>
          </div>

          <div className="dashboard-header-actions">

            <ThemeToggle />

            <button
              className="notification-button"
              aria-label="Notifications"
            >
              <Bell size={20} />
            </button>

          </div>

        </header>

        {/* WELCOME SECTION */}
        <section className="welcome-banner">

          <div>
            <span>YOUR LEARNING SPACE</span>

            <h2>
              Hello, {user?.name || "Student"}! 👋
            </h2>

            <p>
              Every day is a new opportunity to improve your skills.
            </p>
          </div>

          <div className="welcome-decoration">
            <GraduationCap size={85} />
          </div>

        </section>

        {/* STATISTICS */}
        <section className="stats-grid">

          {statCards.map((stat) => {
            const Icon = stat.icon;

            return (
              <div className="stat-card" key={stat.label}>

                <div className={`stat-icon ${stat.color}`}>
                  <Icon size={22} />
                </div>

                <p>{stat.label}</p>

                <h2>
                  {loadingStats ? (
                    <LoaderCircle
                      size={22}
                      className="dashboard-spinner"
                    />
                  ) : (
                    stat.value ?? 0
                  )}
                </h2>

                <span>{stat.description}</span>

              </div>
            );
          })}

        </section>

        {statsError && (
          <p className="dashboard-stats-error">
            {statsError}
          </p>
        )}

        {/* LEARNING TOOLS */}
        <section className="learning-section">

          <div className="dashboard-section-heading">

            <div>
              <h2>Explore Learning Tools</h2>
              <p>
                Choose a tool and start improving your skills.
              </p>
            </div>

            <span className="level-badge">
              {user?.level || "Beginner"} Level
            </span>

          </div>

          <div className="learning-tools-grid">

            {learningTools.map((tool) => {
              const Icon = tool.icon;

              return (
                <Link
                  to={tool.path}
                  className="learning-tool-card"
                  key={tool.title}
                >

                  <div className="tool-icon">
                    <Icon size={25} />
                  </div>

                  <h3>{tool.title}</h3>

                  <p>{tool.description}</p>

                  <span className="tool-explore">
                    Explore <ArrowUpRight size={17} />
                  </span>

                </Link>
              );
            })}

          </div>

        </section>

      </main>

    </div>
  );
}

export default Dashboard;
