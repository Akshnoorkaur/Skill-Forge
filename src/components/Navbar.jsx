import AppIcon from "./AppIcon";
import "../styles/Navbar.css";

function Navbar({ title, onMenuToggle }) {
  const user = JSON.parse(localStorage.getItem("user") || "null");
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
        <h2>{title || "SkillForge"}</h2>
      </div>

      <div className="navbar-right">
        <input
          type="text"
          placeholder="Search courses..."
          className="navbar-search"
        />

        <button className="notification-btn" type="button" aria-label="Notifications">
          🔔
        </button>

        <div className="user-info">
          <div className="user-avatar">{firstLetter}</div>
          <span className="user-name">{userName}</span>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
