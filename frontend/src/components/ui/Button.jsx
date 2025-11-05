import { memo } from "react";
import "./Button.css";

const Button = memo(({ type = "button", onClick, children, disabled }) => (
  <button className="btn" type={type} onClick={onClick} disabled={disabled}>
    {children}
  </button>
));

export default Button;
