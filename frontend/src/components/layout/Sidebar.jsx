import React from "react";
import { useAuth } from "../../contexts/AuthContext";
import { useTasks } from "../../contexts/TaskContext";
import "./Sidebar.css";

export default function Sidebar() {
  const { user, logout } = useAuth();
  const { fetchSummary, range } = useTasks();

  return (
    <aside className="sidebar">
      <div className="sidebar__profile">
        <img src="/user.png" alt="User Avatar" className="sidebar__avatar" />
        <p className="sidebar__subtitle">Report for</p>
        <h2 className="sidebar__name">{user?.name || "User"}</h2>
      </div>

      <nav className="sidebar__nav">
        {["daily", "weekly", "monthly"].map((type) => (
          <button
            key={type}
            className={`sidebar__btn ${range === type ? "active" : ""}`}
            onClick={() => fetchSummary(type)}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </button>
        ))}
      </nav>

      <button className="sidebar__logout" onClick={logout}>
        Logout
      </button>
    </aside>
  );
}
