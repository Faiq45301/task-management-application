import React, { memo } from "react";
import "./Button.css";

const Spinner = () => (
  <svg className="spinner" viewBox="0 0 50 50">
    <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="4" />
  </svg>
);

const Button = ({
  children,
  onClick,
  type = "button",
  disabled = false,
  loading = false,
  variant = "primary", // new prop
  fullWidth = false,   // new prop
}) => {
  return (
    <button
      className={`btn ${variant} ${fullWidth ? "full" : ""}`}
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
    >
      {loading ? (
        <>
          <Spinner />
          <span className="btn-text">Please wait...</span>
        </>
      ) : (
        <span className="btn-text">{children}</span>
      )}
    </button>
  );
};

export default memo(Button);
