function Sidebar({
  activePage,
  setActivePage,
  reminderCount,
}) {
  return (
    <aside className="sidebar">

      {/* LOGO */}
      <div className="logo">
        <div className="logo-icon">🎓</div>
        <h2>InternTrack</h2>
      </div>

      {/* MENU */}
      <nav className="sidebar-menu">

        <button
          className={activePage === "dashboard" ? "active" : ""}
          onClick={() => setActivePage("dashboard")}
        >
          🏠
          <span>Dashboard</span>
        </button>

        <button
          className={activePage === "applications" ? "active" : ""}
          onClick={() => setActivePage("applications")}
        >
          📋
          <span>Applications</span>
        </button>

        <button
          className={activePage === "interviews" ? "active" : ""}
          onClick={() => setActivePage("interviews")}
        >
          📅
          <span>Interviews</span>
        </button>

        {/* REMINDERS */}
        <button
          className={activePage === "reminders" ? "active" : ""}
          onClick={() => setActivePage("reminders")}
        >
          <span className="menu-icon">🔔</span>

          <span>Reminders</span>

          {reminderCount > 0 && (
            <span className="reminder-badge">
              {reminderCount}
            </span>
          )}
        </button>

        <button
          className={activePage === "analytics" ? "active" : ""}
          onClick={() => setActivePage("analytics")}
        >
          📊
          <span>Analytics</span>
        </button>

        <button
          className={activePage === "ai-analyzer" ? "active" : ""}
          onClick={() => setActivePage("ai-analyzer")}
        >
          🤖
          <span>AI Job Analyzer</span>
        </button>

        <button
          className={activePage === "saved-ai" ? "active" : ""}
          onClick={() => setActivePage("saved-ai")}
        >
          💾
          <span>Saved Analyses</span>
        </button>

        <button
          className={activePage === "profile" ? "active" : ""}
          onClick={() => setActivePage("profile")}
        >
          👤
          <span>Profile</span>
        </button>

        <button
          className={activePage === "settings" ? "active" : ""}
          onClick={() => setActivePage("settings")}
        >
          ⚙️
          <span>Settings</span>
        </button>

      </nav>

    </aside>
  );
}

export default Sidebar;