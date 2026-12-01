
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  GraduationCap,
  User,
  Mail,
  Lock,
  ArrowRight
} from "lucide-react";

import { useDispatch } from "react-redux";

import API from "../services/api";
import { setCredentials } from "../features/auth/authSlice";
import ThemeToggle from "../components/common/ThemeToggle";

import "./Register.css";

function Register() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    level: "Beginner"
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const response = await API.post("/auth/register", formData);

      dispatch(
        setCredentials({
          user: response.data.user,
          token: response.data.token
        })
      );

      navigate("/dashboard");

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-page">

      <div className="register-theme-toggle">
        <ThemeToggle />
      </div>

      <div className="register-card">

        <Link to="/" className="register-brand">
          <GraduationCap size={28} />
          <span>
            CampusMate <b>AI</b>
          </span>
        </Link>

        <div className="register-heading">
          <h1>Create your account</h1>
          <p>Start your smarter learning journey today.</p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Full Name</label>

          <div className="register-input">
            <User size={19} />

            <input
              type="text"
              name="name"
              placeholder="Enter your full name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <label>Email Address</label>

          <div className="register-input">
            <Mail size={19} />

            <input
              type="email"
              name="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <label>Password</label>

          <div className="register-input">
            <Lock size={19} />

            <input
              type="password"
              name="password"
              placeholder="Minimum 6 characters"
              value={formData.password}
              onChange={handleChange}
              minLength={6}
              required
            />
          </div>

          <label>Learning Level</label>

          <select
            name="level"
            value={formData.level}
            onChange={handleChange}
            className="register-select"
          >
            <option value="Beginner">Beginner</option>
            <option value="Intermediate">Intermediate</option>
            <option value="Advanced">Advanced</option>
          </select>

          {error && (
            <p className="register-error">{error}</p>
          )}

          <button
            type="submit"
            className="register-submit"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}

            {!loading && <ArrowRight size={19} />}
          </button>

        </form>

        <p className="register-login">
          Already have an account?{" "}
          <Link to="/login">Login</Link>
        </p>

      </div>

    </div>
  );
}

export default Register;
