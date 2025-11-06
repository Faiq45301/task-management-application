// src/pages/LoginPage.jsx
import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthForm from "../components/auth/AuthForm";

export default function LoginPage() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async (values) => {
    await login(values.email, values.password);
    // on success, AuthContext will set user/token and ProtectedRoute will allow redirect
    navigate("/");
  };

  return (
    <AuthLayout title="Sign in">
      <AuthForm
        title="Log in"
        fields={[
          { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
          { name: "password", label: "Password", type: "password", placeholder: "Enter your password" }
        ]}
        onSubmit={handleLogin}
        loading={loading}
        error={error}
        links={[{ to: "/signup", text: "Don't have an account?", label: "Create account" }, { to: "/forgot-password", text: "", label: "Forgot password?" }]}
      />
    </AuthLayout>
  );
}
