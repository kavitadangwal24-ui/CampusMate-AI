
import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";

import {
  UserRound,
  Mail,
  GraduationCap,
  Trophy,
  Flame,
  Target,
  BookOpen,
  Award,
  Star,
  CalendarDays,
  Pencil,
  Save,
  X,
  LoaderCircle,
  BrainCircuit,
  Calculator,
  FileText
} from "lucide-react";

import { setCredentials } from "../features/auth/authSlice";
import profileService from "../features/profile/profileService";
import dashboardService from "../features/dashboard/dashboardService";
import ThemeToggle from "../components/common/ThemeToggle";

import "./Profile.css";

const achievements = [
  {
    title: "First Step",
    description: "Started your learning journey",
    icon: <Star size={23} />,
    unlocked: true
  },
  {
    title: "Code Explorer",
    description: "Practised coding challenges",
    icon: <BookOpen size={23} />,
    unlocked: false
  },
  {
    title: "Consistency Star",
    description: "Maintain a learning streak",
    icon: <Flame size={23} />,
    unlocked: false
  },
  {
    title: "Goal Crusher",
    description: "Complete your learning goals",
    icon: <Target size={23} />,
    unlocked: false
  }
];

function Profile() {
  const dispatch = useDispatch();

  const { user, token } = useSelector(
    (state) => state.auth
  );

  const [profile, setProfile] = useState(user || {});

  const [formData, setFormData] = useState({
    name: user?.name || "",
    level: user?.level || "Beginner"
  });

  const [dashboardStats, setDashboardStats] = useState({
    notesCreated: 0,
    interviewsCompleted: 0,
    aptitudeAttempts: 0,
    topicsCompleted: 0,
    totalActivities: 0
  });

  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [statsLoading, setStatsLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // FETCH PROFILE
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);

        const response = await profileService.getProfile();

        setProfile(response.profile);

        setFormData({
          name: response.profile.name || "",
          level: response.profile.level || "Beginner"
        });

        dispatch(
          setCredentials({
            user: response.profile,
            token
          })
        );

      } catch (err) {
        setError(
          err.response?.data?.message ||
          "Unable to load profile."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [dispatch, token]);

  // FETCH REAL DASHBOARD STATISTICS
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setStatsLoading(true);

        const response =
          await dashboardService.getDashboardStats();

        setDashboardStats(
          response.stats || {
            notesCreated: 0,
            interviewsCompleted: 0,
            aptitudeAttempts: 0,
            topicsCompleted: 0,
            totalActivities: 0
          }
        );

      } catch (err) {
        console.error(
          "Profile Statistics Error:",
          err.response?.data?.message || err.message
        );
      } finally {
        setStatsLoading(false);
      }
    };

    fetchStats();
  }, []);

  // HANDLE FORM INPUTS
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // UPDATE PROFILE
  const handleSave = async (e) => {
    e.preventDefault();

    if (!formData.name.trim()) {
      setError("Please enter your name.");
      return;
    }

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const response = await profileService.updateProfile({
        name: formData.name.trim(),
        level: formData.level
      });

      setProfile(response.profile);

      dispatch(
        setCredentials({
          user: response.profile,
          token
        })
      );

      setIsEditing(false);
      setSuccess("Profile updated successfully!");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to update profile."
      );
    } finally {
      setSaving(false);
    }
  };

  // CANCEL EDITING
  const handleCancel = () => {
    setFormData({
      name: profile.name || "",
      level: profile.level || "Beginner"
    });

    setIsEditing(false);
    setError("");
  };

  // REAL PROFILE STATISTICS
  const stats = [
    {
      label: "Topics Completed",
      value: dashboardStats.topicsCompleted,
      icon: <BookOpen />
    },
    {
      label: "Notes Created",
      value: dashboardStats.notesCreated,
      icon: <FileText />
    },
    {
      label: "Interviews Completed",
      value: dashboardStats.interviewsCompleted,
      icon: <BrainCircuit />
    },
    {
      label: "Aptitude Attempts",
      value: dashboardStats.aptitudeAttempts,
      icon: <Calculator />
    }
  ];

  if (loading) {
    return (
      <div className="profile-page">
        <div className="profile-loading">
          <ThemeToggle />

          <LoaderCircle
            size={28}
            className="profile-spinner"
          />

          <p>Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">

      {/* HEADER */}
      <header className="profile-page-header">

        <div>
          <span className="profile-label">
            STUDENT ACCOUNT
          </span>

          <h1>My Profile</h1>

          <p>
            Manage your learning identity and celebrate your progress.
          </p>
        </div>

        <div className="profile-header-actions">
          <ThemeToggle />

          <div className="profile-header-icon">
            <UserRound size={30} />
          </div>
        </div>

      </header>

      {error && (
        <div className="profile-message profile-error">
          {error}
        </div>
      )}

      {success && (
        <div className="profile-message profile-success">
          {success}
        </div>
      )}

      {/* MAIN PROFILE CARD */}
      <section className="profile-main-card">

        <div className="profile-large-avatar">
          <UserRound size={42} />
        </div>

        <div className="profile-main-info">

          <span className="profile-member-tag">
            CAMPUSMATE LEARNER
          </span>

          <h2>{profile?.name || "Student"}</h2>

          <p>
            <Mail size={15} />
            {profile?.email || "No email available"}
          </p>

          <span className="profile-level">
            <GraduationCap size={16} />
            {profile?.level || "Beginner"} Level
          </span>

        </div>

        <div className="profile-status">
          <span className="status-dot" />
          Active Learner
        </div>

      </section>

      {/* EDIT PROFILE */}
      <section className="profile-edit-card">

        <div className="profile-section-heading">

          <div>
            <h2>Edit Personal Details</h2>
            <p>Keep your student information up to date.</p>
          </div>

          {!isEditing && (
            <button
              className="profile-edit-button"
              onClick={() => {
                setSuccess("");
                setError("");
                setIsEditing(true);
              }}
            >
              <Pencil size={16} />
              Edit Profile
            </button>
          )}

        </div>

        {isEditing && (
          <form
            onSubmit={handleSave}
            className="profile-edit-form"
          >

            <label htmlFor="profile-name">
              Full Name
            </label>

            <input
              id="profile-name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              maxLength={60}
              required
            />

            <label htmlFor="profile-level">
              Learning Level
            </label>

            <select
              id="profile-level"
              name="level"
              value={formData.level}
              onChange={handleChange}
            >
              <option value="Beginner">Beginner</option>
              <option value="Intermediate">Intermediate</option>
              <option value="Advanced">Advanced</option>
            </select>

            <div className="profile-form-actions">

              <button type="submit" disabled={saving}>
                {saving ? (
                  <LoaderCircle size={16} />
                ) : (
                  <Save size={16} />
                )}

                {saving ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={handleCancel}
                disabled={saving}
              >
                <X size={16} />
                Cancel
              </button>

            </div>

          </form>
        )}

      </section>

      {/* REAL STATISTICS */}
      <section className="profile-stats-grid">

        {stats.map((stat) => (
          <div
            className="profile-stat-card"
            key={stat.label}
          >

            <div className="profile-stat-icon">
              {stat.icon}
            </div>

            <div>
              <h3>
                {statsLoading ? "..." : stat.value}
              </h3>

              <p>{stat.label}</p>
            </div>

          </div>
        ))}

      </section>

      {/* PERSONAL INFORMATION */}
      <section className="profile-details-card">

        <div className="profile-section-heading">

          <div>
            <h2>Personal Information</h2>
            <p>Your registered account details</p>
          </div>

          <UserRound size={22} />

        </div>

        <div className="profile-detail-grid">

          <div className="profile-detail-item">
            <span>Full Name</span>
            <strong>{profile?.name || "Student"}</strong>
          </div>

          <div className="profile-detail-item">
            <span>Email Address</span>
            <strong>{profile?.email || "Not available"}</strong>
          </div>

          <div className="profile-detail-item">
            <span>Learning Level</span>
            <strong>{profile?.level || "Beginner"}</strong>
          </div>

          <div className="profile-detail-item">
            <span>Account Type</span>
            <strong>Student</strong>
          </div>

        </div>

      </section>

      {/* ACHIEVEMENTS */}
      <section className="achievements-section">

        <div className="profile-section-heading">

          <div>
            <h2>My Achievements</h2>
            <p>Milestones from your learning journey</p>
          </div>

          <Award size={24} />

        </div>

        <div className="achievements-grid">

          {achievements.map((item) => (
            <div
              className={`achievement-card ${
                item.unlocked ? "unlocked" : "locked"
              }`}
              key={item.title}
            >

              <div className="achievement-icon">
                {item.icon}
              </div>

              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>

                <span>
                  {item.unlocked
                    ? "Unlocked"
                    : "Not unlocked yet"}
                </span>
              </div>

            </div>
          ))}

        </div>

      </section>

      {/* FOOTER */}
      <div className="profile-footer-note">

        <CalendarDays size={19} />

        <p>
          Keep learning every day. Every small step counts!
        </p>

      </div>

    </div>
  );
}

export default Profile;
