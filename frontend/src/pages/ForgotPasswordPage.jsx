// src/pages/ForgotPasswordPage.jsx
import React, { useState } from "react";
import AuthLayout from "../components/auth/AuthLayout";
import AuthForm from "../components/auth/AuthForm";
import { AuthAPI } from "../api/auth";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(false);

  const handleForgot = async ({ email }) => {
    setLoading(true); setError(null);
    try {
      await AuthAPI.forgotPassword({ email });
      setSent(true);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to send reset link");
    } finally { setLoading(false); }
  };

  if (sent) {
    return (
      <AuthLayout title="Forgot password">
        <div style={{ color:"#fff", textAlign:"center" }}>
          <h2 style={{marginBottom:8}}>Check your email</h2>
          <p style={{color:"rgba(255,255,255,0.85)"}}>We've sent a reset link if the account exists.</p>
          <a href="/login" style={{ display:"inline-block", marginTop:16, color:"var(--accent)" }}>Back to login</a>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Password reset">
      <AuthForm
        title="Forgot Password"
        fields={[{ name: "email", label: "Email", type: "email", placeholder: "you@example.com" }]}
        onSubmit={handleForgot}
        loading={loading}
        error={error}
        links={[{ to: "/login", text: "Remembered?", label: "Sign in" }]}
      />
    </AuthLayout>
  );
}
