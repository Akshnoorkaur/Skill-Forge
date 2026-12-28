import { useState } from "react";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import AIAssistant from "./AIAssistant";
import "../styles/Layout.css";
import "../styles/AppTheme.css";

function Layout({ children, title }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="dashboard-layout">
      <div className="dash-ambient dash-ambient-1" aria-hidden="true" />
      <div className="dash-ambient dash-ambient-2" aria-hidden="true" />

      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      {sidebarOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <main className="main-content">
        <Navbar
          title={title}
          onMenuToggle={() => setSidebarOpen((v) => !v)}
        />

        <div className="page-content">{children}</div>
      </main>

      <AIAssistant />
    </div>
  );
}

export default Layout;
