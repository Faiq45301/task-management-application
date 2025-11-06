// src/components/auth/AuthForm.jsx
import React, { useState, useCallback } from "react";
import Input from "../ui/Input";
import Button from "../ui/Button";
import ErrorBanner from "../shared/ErrorBanner";
import "./AuthForm.css";

export default function AuthForm({ title, fields = [], onSubmit, loading = false, error = null, links = [] }) {
  const initial = fields.reduce((acc, f) => ({ ...acc, [f.name]: f.default || "" }), {});
  const [form, setForm] = useState(initial);

  const handleChange = useCallback((name, value) => {
    setForm(prev => ({ ...prev, [name]: value }));
  }, []);

  const submit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="auth-form-root">
      <h2 className="form-title">{title}</h2>
      {error && <ErrorBanner message={error} />}
      <form onSubmit={submit} className="form-body" noValidate>
        {fields.map(f => (
          <Input key={f.name} name={f.name} label={f.label} type={f.type || "text"} value={form[f.name]} onChange={(v) => handleChange(f.name, v)} placeholder={f.placeholder} />
        ))}

        <div style={{ marginTop: "0.5rem" }}>
          <Button type="submit" loading={loading}>{title}</Button>
        </div>

        <div className="form-links">
          {links.map((l, idx) => (
            <a key={idx} href={l.to} className="link">{l.text} <strong>{l.label}</strong></a>
          ))}
        </div>
      </form>
    </div>
  );
}
