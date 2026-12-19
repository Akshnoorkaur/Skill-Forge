import { useState } from "react";
import { Link } from "react-router-dom";
import AppIcon from "../components/AppIcon";
import "../styles/login.css";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
  };

  return (
    <div className="login-page">
      <div className="blur blur1"></div>
      <div className="blur blur2"></div>

      <div className="login-container" style={{ maxWidth: 520, flexDirection: "column" }}>
        <div className="login-box" style={{ width: "100%", padding: "50px 40px" }}>
          <h2>Reset Password</h2>
          <p>Enter your account email to request a password reset link.</p>

          {submitted ? (
            <div style={{ marginTop: 10 }}>
              <div
                style={{
                  background: "rgba(34, 197, 94, 0.14)",
                  border: "1px solid rgba(34, 197, 94, 0.4)",
                  color: "#bbf7d0",
                  borderRadius: 14,
                  padding: "16px 18px",
                  fontSize: 14,
                  lineHeight: 1.6,
                  marginBottom: 24,
                }}
              >
                If an account exists for <strong>{email}</strong>, password reset
                instructions have been prepared. Please contact{" "}
                <a
                  href="mailto:contact@skillforge.com"
                  style={{ color: "#c4b5fd", textDecoration: "underline" }}
                >
                  contact@skillforge.com
                </a>{" "}
                if you need immediate assistance.
              </div>
              <Link
                to="/login"
                style={{
                  display: "block",
                  textAlign: "center",
                  padding: 15,
                  borderRadius: 15,
                  background: "linear-gradient(135deg,#6C63FF,#9D4EDD)",
                  color: "#fff",
                  fontWeight: 600,
                  textDecoration: "none",
                }}
              >
                Back to Login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate>
              <div className="input-box">
                <AppIcon name="mail" size={18} style={{ color: "#8B7BFF", marginRight: 12 }} />
                <input
                  type="email"
                  placeholder="Email Address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              {error && <p className="login-message">{error}</p>}

              <button type="submit" style={{ marginTop: 12 }}>
                Send Reset Link
              </button>
            </form>
          )}

          <div className="signup">
            Remembered your password?
            <Link to="/login">Login</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ForgotPassword;
