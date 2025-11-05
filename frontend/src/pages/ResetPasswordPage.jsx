import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import AuthForm from "../components/auth/AuthForm";
import { AuthAPI } from "../api/auth";

export default function ResetPasswordPage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const token = searchParams.get("token");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleReset = async ({ newPassword }) => {
    setLoading(true);
    setError(null);
    try {
      await AuthAPI.resetPassword({ token, newPassword });
      setSuccess(true);
    } catch (err) {
      setError(err.response?.data?.error || "Failed to reset password");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (success) {
      const timer = setTimeout(() => navigate("/login"), 2500);
      return () => clearTimeout(timer);
    }
  }, [success, navigate]);

  if (success)
    return (
      <div className="auth-container">
        <div className="auth-form">
          <h2>Password Reset Successful 🎉</h2>
          <p>Redirecting to login...</p>
        </div>
      </div>
    );

  return (
    <AuthForm
      title="Reset Password"
      fields={[
        {
          name: "newPassword",
          label: "New Password",
          type: "password",
          placeholder: "Enter your new password",
        },
      ]}
      onSubmit={handleReset}
      loading={loading}
      error={error}
    />
  );
}
