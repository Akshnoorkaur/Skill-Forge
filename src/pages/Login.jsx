import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import AppIcon from "../components/AppIcon";
import { apiFetch } from "../services/api";
import "../styles/login.css";

function Login() {
  const [email, setEmail] = useState(() => localStorage.getItem("rememberedEmail") || "");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(() => localStorage.getItem("rememberMe") === "true");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleModalOpen, setGoogleModalOpen] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const response = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        if (data.token) {
          localStorage.setItem("token", data.token);
        }

        if (remember) {
          localStorage.setItem("rememberMe", "true");
          localStorage.setItem("rememberedEmail", email);
        } else {
          localStorage.removeItem("rememberMe");
          localStorage.removeItem("rememberedEmail");
        }

        navigate("/dashboard");
      } else {
        setMessage(data.message || "Invalid email or password");
      }
    } catch {
      setMessage("Unable to connect to server. Please try again shortly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <div className="blur blur1"></div>
      <div className="blur blur2"></div>

      <div className="login-container">
        <div className="left">
          <h1 className="cosmic-heading-row">
            Welcome Back{" "}
            <AppIcon name="sparkles" size={32} glow animate="pulse" style={{ color: "#22d3ee" }} />
          </h1>

          <p>
            Continue your learning journey and track your Career Readiness
            with SkillForge.
          </p>

          <div className="features">
            <div className="item">
              <span className="item-svg">
                <AppIcon name="road" size={18} />
              </span>
              <span>Personalized Roadmaps</span>
            </div>

            <div className="item">
              <span className="item-svg">
                <AppIcon name="chart" size={18} />
              </span>
              <span>Career Readiness Score</span>
            </div>

            <div className="item">
              <span className="item-svg">
                <AppIcon name="trophy" size={18} />
              </span>
              <span>Achievements & Badges</span>
            </div>
          </div>
        </div>

        <div className="login-box">
          <h2>Login</h2>
          <p>Access your SkillForge dashboard</p>

          <form onSubmit={handleLogin}>
            <div className="input-box">
              <AppIcon name="mail" size={18} className="field-svg" />
              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="input-box">
              <AppIcon name="lock" size={18} className="field-svg" />
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="login-eye-btn"
                aria-label={showPassword ? "Hide password" : "Show password"}
                onClick={() => setShowPassword((prev) => !prev)}
              >
                <AppIcon name={showPassword ? "eyeOff" : "eye"} size={18} />
              </button>
            </div>

            <div className="options">
              <label>
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                />
                Remember Me
              </label>

              <Link to="/forgot">Forgot Password?</Link>
            </div>

            <button type="submit" disabled={loading}>
              {loading ? "Signing in..." : "Login"}
            </button>

            {message && <p className="login-message">{message}</p>}
          </form>

          <div className="or">OR</div>

          <button
            className="google"
            type="button"
            onClick={() => setGoogleModalOpen(true)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#EA4335"
                d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.2.8 3.9 1.5l2.7-2.6C16.9 3.3 14.7 2.4 12 2.4 6.7 2.4 2.4 6.7 2.4 12S6.7 21.6 12 21.6c6.9 0 9.6-4.8 9.6-7.3 0-.5 0-.9-.1-1.3H12z"
              />
            </svg>
            Continue with Google
          </button>

          <div className="signup">
            Don&apos;t have an account?
            <Link to="/signup">Sign Up</Link>
          </div>

          <div className="signup" style={{ marginTop: 12 }}>
            <Link to="/" style={{ fontWeight: 500, fontSize: 14 }}>
              ← Back to Home
            </Link>
          </div>
        </div>
      </div>

      {googleModalOpen && (
        <div
          className="sf-modal-backdrop"
          role="dialog"
          aria-modal="true"
          onClick={() => setGoogleModalOpen(false)}
        >
          <div className="sf-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="sf-modal-head">
              <h3>Google Sign-In</h3>
              <button
                type="button"
                className="sf-modal-close"
                aria-label="Close modal"
                onClick={() => setGoogleModalOpen(false)}
              >
                <AppIcon name="close" size={18} />
              </button>
            </div>
            <p className="sf-modal-text">
              Google OAuth client credentials are not yet connected to the backend.
              Please sign in with your email and password, or create a free account.
            </p>
            <div className="sf-modal-actions">
              <button
                type="button"
                className="sf-btn-secondary"
                onClick={() => setGoogleModalOpen(false)}
              >
                Use Email Login
              </button>
              <Link
                to="/signup"
                className="sf-btn-primary"
                onClick={() => setGoogleModalOpen(false)}
              >
                Create Account
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Login;
