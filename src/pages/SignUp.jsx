
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import AppIcon from "../components/AppIcon";
import PasswordRules from "../components/PasswordRules";
import { checkPasswordStrength } from "../utils/password";
import { apiFetch } from "../services/api";
import "../styles/SignUp.css";


function SignUp() {

  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSignUp = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !gender || !password || !confirmPassword) {
      setError("All fields are required!");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }

    const strength = checkPasswordStrength(password);
    if (!strength.valid) {
      setError(strength.error);
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match!");
      return;
    }

    try {
      setLoading(true);

      const response = await apiFetch("/api/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: password
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "SignUp failed!");
      }

      if (data.token && data.user) {
        localStorage.setItem("token", data.token);
        localStorage.setItem("user", JSON.stringify(data.user));
        navigate("/dashboard");
        return;
      }

      alert("SignUp successful!");

      navigate("/login");

    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signUp-page">

      <div className="signUp-blur signUp-blur1"></div>
      <div className="signUp-blur signUp-blur2"></div>

      <div className="signUp-container">

        {/* LEFT PANEL */}

        <div className="signUp-left">

          <h1 className="cosmic-heading-row">
            Join SkillForge{" "}
            <AppIcon name="rocket" size={32} glow animate="float" style={{ color: "#e879f9" }} />
          </h1>

          <p>
            Create your account and start building your
            personalized career journey.
          </p>

          <div className="signUp-features">

            <div className="signUp-item">
              <AppIcon name="graduate" size={18} style={{ color: "#8B7BFF" }} />
              <span>Learn new skills</span>
            </div>

            <div className="signUp-item">
              <AppIcon name="chart" size={18} style={{ color: "#8B7BFF" }} />
              <span>Track your progress</span>
            </div>

            <div className="signUp-item">
              <AppIcon name="road" size={18} style={{ color: "#8B7BFF" }} />
              <span>Build your career roadmap</span>
            </div>

          </div>

        </div>

        {/* RIGHT PANEL */}

        <div className="signUp-box">

          <h2>Sign Up</h2>

          <form onSubmit={handleSignUp}>

            <div className="signUp-input-box">
              <AppIcon name="user" size={17} style={{ color: "#8B7BFF", marginRight: 12 }} />

              <input
                type="text"
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="signUp-input-box">
              <AppIcon name="mail" size={17} style={{ color: "#8B7BFF", marginRight: 12 }} />

              <input
                type="email"
                placeholder="Email Address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="signUp-input-box">
              <AppIcon name="user" size={17} style={{ color: "#8B7BFF", marginRight: 12 }} />

              <select
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>

            <div className="signUp-input-box">
              <AppIcon name="lock" size={17} style={{ color: "#8B7BFF", marginRight: 12 }} />

              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />

              <button
                type="button"
                className="signUp-eye"
                aria-label={showPassword ? "Hide password" : "Show password"}
                style={{ background: "transparent", border: "none", color: "#a5b4fc", cursor: "pointer", padding: 4 }}
                onClick={() => setShowPassword(!showPassword)}
              >
                <AppIcon name={showPassword ? "eyeOff" : "eye"} size={17} />
              </button>
            </div>

            <div style={{ margin: "-6px 0 12px" }}>
              <PasswordRules password={password} />
            </div>

            <div className="signUp-input-box">
              <AppIcon name="lock" size={17} style={{ color: "#8B7BFF", marginRight: 12 }} />

              <input
                type={showConfirm ? "text" : "password"}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />

              <button
                type="button"
                className="signUp-eye"
                aria-label={showConfirm ? "Hide confirm password" : "Show confirm password"}
                style={{ background: "transparent", border: "none", color: "#a5b4fc", cursor: "pointer", padding: 4 }}
                onClick={() => setShowConfirm(!showConfirm)}
              >
                <AppIcon name={showConfirm ? "eyeOff" : "eye"} size={17} />
              </button>
            </div>

            {error && (
              <p className="signUp-error">{error}</p>
            )}

            <button type="submit" disabled={loading}>
              {loading ? "Creating Account..." : "Sign Up"}
            </button>

          </form>

          <div className="signUp-login">
            Already have an account?{" "}
            <Link to="/login">Login</Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default SignUp;
