// src/components/auth/AuthLayout.jsx
import React from "react";
import "./AuthLayout.css";

export default function AuthLayout({ children, title, subtitle }) {
  return (
    <div className="auth-hero">
      <div className="auth-grid">
        <div className="auth-left">
          <h1 className="auth-hero-title">Welcome back …</h1>
          <p className="auth-hero-sub">{subtitle || "Sign in to continue to your tasks"}</p>
        </div>

        <div className="auth-card-wrapper">
          <div className="auth-card" role="region" aria-label={title || "Authentication form"}>
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
