
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  GraduationCap,
  Mail,
  Lock,
  ArrowRight
} from "lucide-react";

import { useDispatch } from "react-redux";

import API from "../services/api";
import { setCredentials } from "../features/auth/authSlice";
import ThemeToggle from "../components/common/ThemeToggle";

import "./Login.css";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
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
      const response = await API.post("/auth/login", formData);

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
        "Login failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-theme-toggle">
        <ThemeToggle />
      </div>

      <div className="login-card">

        <Link to="/" className="login-brand">
          <GraduationCap size={28} />
          <span>
            CampusMate <b>AI</b>
          </span>
        </Link>

        <div className="login-heading">
          <h1>Welcome Back!</h1>
          <p>
            Continue your journey towards smarter learning.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <label>Email Address</label>

          <div className="login-input">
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

          <div className="login-input">
            <Lock size={19} />

            <input
              type="password"
              name="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={handleChange}
              required
            />
          </div>

          {error && (
            <p className="login-error">{error}</p>
          )}

          <button
            type="submit"
            className="login-submit"
            disabled={loading}
          >
            {loading ? "Logging in..." : "Login to Account"}

            {!loading && <ArrowRight size={19} />}
          </button>

        </form>

        <p className="login-register">
          Don't have an account?{" "}
          <Link to="/register">Create Account</Link>
        </p>

      </div>

    </div>
  );
}

export default Login;
