import { NavLink } from "react-router-dom";
import AppIcon from "./AppIcon";
import { clearAuthSession } from "../services/api";
import "../styles/Sidebar.css";

function Sidebar({ open = false, onClose }) {
  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand-row">
        <div className="brand">🎓 SkillForge</div>
        <button
          type="button"
          className="sidebar-close-btn"
          aria-label="Close navigation"
          onClick={onClose}
        >
          <AppIcon name="close" size={18} />
        </button>
      </div>

      <nav className="sidebar-nav">
        <NavLink to="/dashboard" onClick={handleLinkClick}>🏠 Dashboard</NavLink>
        <NavLink to="/roadmap" onClick={handleLinkClick}>🗺️ Career Roadmap</NavLink>
        <NavLink to="/courses" onClick={handleLinkClick}>📖 Explore Courses</NavLink>
        <NavLink to="/learning" onClick={handleLinkClick}>📚 My Learning</NavLink>
        <NavLink to="/learning-insights" onClick={handleLinkClick}>📊 Learning Insights</NavLink>
        <NavLink to="/achievements" onClick={handleLinkClick}>🏆 Achievements</NavLink>
        <NavLink to="/progress" onClick={handleLinkClick}>📈 Progress</NavLink>
        <NavLink to="/assessment" onClick={handleLinkClick}>🧠 Skill Assessment</NavLink>
        <NavLink to="/recommendations" onClick={handleLinkClick}>✨ Recommendations</NavLink>
        <NavLink to="/profile" onClick={handleLinkClick}>👤 Profile</NavLink>
        <NavLink to="/settings" onClick={handleLinkClick}>⚙️ Settings</NavLink>
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/login"
          onClick={() => {
            clearAuthSession();
            handleLinkClick();
          }}
        >
          ↪ Logout
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
