import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import AppIcon from "./AppIcon";
import "../styles/Navbar.css";

function readUser() {
  try {
    return JSON.parse(localStorage.getItem("user") || "null");
  } catch {
    return null;
  }
}

function Navbar({ title, onMenuToggle }) {
  const [user, setUser] = useState(readUser);

  useEffect(() => {
    const syncUser = () => setUser(readUser());
    window.addEventListener("sf-user-updated", syncUser);
    window.addEventListener("storage", syncUser);
    return () => {
      window.removeEventListener("sf-user-updated", syncUser);
      window.removeEventListener("storage", syncUser);
    };
  }, []);

  const userName = user?.name || "Student";
  const firstLetter = userName.trim().charAt(0).toUpperCase();

  return (
    <header className="navbar">
      <div className="navbar-left">
        <button
          type="button"
          className="navbar-menu-btn"
          aria-label="Open navigation menu"
          onClick={onMenuToggle}
        >
          <AppIcon name="menu" size={20} />
        </button>
        <div className="navbar-title-wrap">
          <h2>{title || "SkillForge"}</h2>
          <span className="navbar-status-pill">
            <span className="navbar-status-dot" /> Live
          </span>
        </div>
      </div>

      <div className="navbar-right">
        <input
          type="text"
          placeholder="Search courses..."
          className="navbar-search"
        />

        <Link
          to="/settings"
          className="notification-btn"
          aria-label="Notification settings"
          title="Notification preferences"
        >
          <AppIcon name="bell" size={17} glow animate="pulse" style={{ color: "#c4b5fd" }} />
        </Link>

        <Link to="/profile" className="user-info" title="View profile">
          <div className="user-avatar">{firstLetter}</div>
          <span className="user-name">{userName}</span>
        </Link>
      </div>
    </header>
  );
}

export default Navbar;
