import { NavLink } from "react-router-dom";
import AppIcon, { CosmicIconBadge } from "./AppIcon";
import { clearAuthSession } from "../services/api";
import "../styles/Sidebar.css";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard", icon: "home", variant: "violet" },
  { to: "/roadmap", label: "Career Roadmap", icon: "map", variant: "cyan" },
  { to: "/courses", label: "Explore Courses", icon: "book", variant: "magenta" },
  { to: "/learning", label: "My Learning", icon: "library", variant: "violet" },
  { to: "/learning-insights", label: "Learning Insights", icon: "analytics", variant: "cyan" },
  { to: "/achievements", label: "Achievements", icon: "trophy", variant: "amber" },
  { to: "/progress", label: "Progress", icon: "trendUp", variant: "emerald" },
  { to: "/assessment", label: "Skill Assessment", icon: "brain", variant: "magenta" },
  { to: "/recommendations", label: "Recommendations", icon: "sparkles", variant: "cyan" },
  { to: "/profile", label: "Profile", icon: "user", variant: "violet" },
  { to: "/settings", label: "Settings", icon: "settings", variant: "emerald" },
];

function Sidebar({ open = false, onClose }) {
  const handleLinkClick = () => {
    if (onClose) onClose();
  };

  return (
    <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
      <div className="sidebar-brand-row">
        <div className="brand">
          <CosmicIconBadge name="orbit" size={18} variant="cyan" animate="spin" />
          <span>SkillForge</span>
        </div>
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
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} onClick={handleLinkClick}>
            <CosmicIconBadge name={item.icon} size={15} variant={item.variant} />
            <span>{item.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-bottom">
        <NavLink
          to="/login"
          onClick={() => {
            clearAuthSession();
            handleLinkClick();
          }}
        >
          <CosmicIconBadge name="logout" size={15} variant="magenta" />
          <span>Logout</span>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
