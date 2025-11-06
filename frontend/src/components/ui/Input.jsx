import React, { memo } from "react";
import "./Input.css";

const Icon = ({ type }) => {
  switch (type) {
    case "email":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <path
            d="M3 6.5h18v11H3z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M21 6.5L12 13 3 6.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "password":
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <rect
            x="3"
            y="11"
            width="18"
            height="9"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M7 11V8a5 5 0 0110 0v3"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    default:
      return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
          <circle
            cx="12"
            cy="8"
            r="3"
            stroke="currentColor"
            strokeWidth="1.6"
          />
          <path
            d="M5 20c1.8-4 5.2-6 7-6s5.2 2 7 6"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

const Input = ({
  label,
  type = "text",
  value,
  onChange,
  name,
  placeholder,
}) => (
  <div className="input-group">
    {label && <label className="input-label">{label}</label>}
    <div className="input-wrapper">
      <span className="input-icon">
        <Icon type={type} />
      </span>
      <input
        className="input-field"
        type={type}
        name={name}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
    </div>
  </div>
);

export default memo(Input);
