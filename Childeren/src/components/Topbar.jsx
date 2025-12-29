import { NavLink, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function Topbar() {
  const navigate = useNavigate();
  const [lightMode, setLightMode] = useState(false);

  // Apply theme to body
  useEffect(() => {
    document.body.classList.toggle("light", lightMode);
  }, [lightMode]);

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <div className="logo">LibMan</div>

        <nav className="nav-links">
          <NavLink to="/dashboard">Dashboard</NavLink>
          <NavLink to="/books">Books</NavLink>
          <NavLink to="/children">Children</NavLink>
          <NavLink to="/borrow">Borrow</NavLink>
          <NavLink to="/fines">Fines</NavLink>
          <NavLink to="/reports">Reports</NavLink>
        </nav>

        <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
          {/* THEME SWITCH */}
          <button
            className="btn"
            style={{
              padding: "6px 12px",
              fontSize: "13px",
            }}
            onClick={() => setLightMode(!lightMode)}
          >
            {lightMode ? "🌙 Dark" : "☀️ Light"}
          </button>

          <button className="btn" onClick={() => navigate("/")}>
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}
