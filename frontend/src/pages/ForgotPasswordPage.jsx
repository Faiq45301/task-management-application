import { useState } from "react";
import AuthForm from "../components/auth/AuthForm";
import { AuthAPI } from "../api/auth";

export default function ForgotPasswordPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleForgot = async ({ email }) => {
    setLoading(true);
    setError(null);
    try {
      await AuthAPI.forgotPassword({ email });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to send reset email");
    } finally {
      setLoading(false);
    }
  };

  if (success)
    return (
      <div className="auth-container">
        <div className="auth-form">
          <h2>Check your email 📧</h2>
          <p>
            A password reset link has been sent to your email (if the account exists).
          </p>
          <a href="/login" style={{ color: "#0d47a1", fontWeight: "bold" }}>
            Back to Login
          </a>
        </div>
      </div>
    );

  return (
    <AuthForm
      title="Forgot Password"
      fields={[
        {
          name: "email",
          label: "Email",
          type: "email",
          placeholder: "Enter your registered email",
        },
      ]}
      onSubmit={handleForgot}
      loading={loading}
      error={error}
      link={{
        text: "Remembered your password?",
        label: "Login",
        to: "/login",
      }}
    />
  );
}
