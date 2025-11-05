import { useAuth } from "../contexts/AuthContext";
import AuthForm from "../components/auth/AuthForm";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleLogin = async ({ email, password }) => {
    await login(email, password);
    if (!error) navigate("/");
  };

  return (
    <>
      <AuthForm
        title="Login"
        fields={[
          { name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
          { name: "password", label: "Password", type: "password", placeholder: "Enter your password" },
        ]}
        onSubmit={handleLogin}
        loading={loading}
        error={error}
        link={{ text: "Don't have an account?", label: "Signup", to: "/signup" }}
      />

      <div style={{ textAlign: "center", marginTop: "1rem" }}>
        <a href="/forgot-password" style={{ color: "#1565c0" }}>
          Forgot your password?
        </a>
      </div>
    </>
  );
}
