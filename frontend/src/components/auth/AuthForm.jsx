import { useState } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import ErrorBanner from "../shared/ErrorBanner";
import "./AuthForm.css";

const AuthForm = ({ title, fields, onSubmit, loading, error, link }) => {
  const [formData, setFormData] = useState(
    fields.reduce((acc, f) => ({ ...acc, [f.name]: "" }), {})
  );

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <h2>{title}</h2>
        {error && <ErrorBanner message={error} />}
        {fields.map((field) => (
          <Input
            key={field.name}
            label={field.label}
            type={field.type}
            value={formData[field.name]}
            onChange={(val) => handleChange(field.name, val)}
            placeholder={field.placeholder}
          />
        ))}
        <Button type="submit" disabled={loading}>
          {loading ? "Please wait..." : title}
        </Button>
        {link && (
          <div className="auth-link">
            {link.text}{" "}
            <a href={link.to} style={{ color: "#64b5f6" }}>
              {link.label}
            </a>
          </div>
        )}
      </form>
    </div>
  );
};

export default AuthForm;
