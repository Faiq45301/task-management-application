// src/pages/SignupPage.jsx
import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import AuthLayout from "../components/auth/AuthLayout";
import AuthForm from "../components/auth/AuthForm";

export default function SignupPage() {
  const { signup, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async (values) => {
    await signup(values.name, values.email, values.password);
    navigate("/"); // navigate to dashboard after signup/login
  };

  return (
    <AuthLayout title="Create account" subtitle="It's just few minutes and secure">
      <AuthForm
        title="Create your account"
        fields={[
          { name: "name", label: "Full name", type: "text", placeholder: "Your full name" },
          { name: "email", label: "Email", type: "email", placeholder: "you@example.com" },
          { name: "password", label: "Password", type: "password", placeholder: "Choose a strong password" }
        ]}
        onSubmit={handleSignup}
        loading={loading}
        error={error}
        links={[{ to: "/login", text: "Already a member?", label: "Sign in" }]}
      />
    </AuthLayout>
  );
}
