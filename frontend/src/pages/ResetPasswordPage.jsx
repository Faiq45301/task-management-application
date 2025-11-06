// src/pages/ResetPasswordPage.jsx
import React, { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthForm from "../components/auth/AuthForm";
import { AuthAPI } from "../api/auth";

export default function ResetPasswordPage() {
  const [search] = useSearchParams();
  const token = search.get("token");
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (!token) setError("Invalid reset link");
  }, [token]);

  const handleReset = async ({ newPassword }) => {
    setLoading(true); setError(null);
    try {
      await AuthAPI.resetPassword({ token, newPassword });
      setSuccess(true);
      setTimeout(() => navigate("/login"), 2000);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to reset password");
    } finally { setLoading(false); }
  };

  if (success) {
    return (
      <AuthLayout title="Reset password">
        <div style={{ textAlign:"center", color:"#fff" }}>
          <h2>Password reset</h2>
          <p>Done — redirecting to login...</p>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout title="Reset password">
      <AuthForm
        title="Reset password"
        fields={[{ name: "newPassword", label: "New password", type: "password", placeholder: "Enter new password" }]}
        onSubmit={handleReset}
        loading={loading}
        error={error}
        links={[{ to: "/login", text: "Back to", label: "Login" }]}
      />
    </AuthLayout>
  );
}
