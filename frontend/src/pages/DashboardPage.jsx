import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const { logout, user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "linear-gradient(135deg, #0d47a1, #1976d2)",
        color: "white",
        textAlign: "center",
        fontFamily: "Inter, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: "1rem" }}>Welcome, {user?.name || "User"} 👋</h1>
      <p style={{ fontSize: "1rem", marginBottom: "2rem" }}>
        You’re logged into your task dashboard.
      </p>

      <button
        onClick={handleLogout}
        style={{
          backgroundColor: "#1565c0",
          color: "white",
          padding: "0.7rem 1.5rem",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
          fontSize: "1rem",
          transition: "background 0.3s",
        }}
        onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#0d47a1")}
        onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#1565c0")}
      >
        Logout
      </button>
    </div>
  );
}
