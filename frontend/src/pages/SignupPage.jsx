import { useAuth } from "../contexts/AuthContext";
import AuthForm from "../components/auth/AuthForm";
import { useNavigate } from "react-router-dom";

export default function SignupPage() {
  const { signup, loading, error } = useAuth();
  const navigate = useNavigate();

  const handleSignup = async ({ name, email, password }) => {
    await signup(name, email, password);
    if (!error) navigate("/");
  };

  return (
    <AuthForm
      title="Signup"
      fields={[
        { name: "name", label: "Full Name", type: "text", placeholder: "Enter your name" },
        { name: "email", label: "Email", type: "email", placeholder: "Enter your email" },
        { name: "password", label: "Password", type: "password", placeholder: "Enter a strong password" },
      ]}
      onSubmit={handleSignup}
      loading={loading}
      error={error}
      link={{ text: "Already have an account?", label: "Login", to: "/login" }}
    />
  );
}
