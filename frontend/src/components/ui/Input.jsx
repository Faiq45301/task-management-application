import { memo } from "react";
import "./Input.css";

const Input = memo(({ label, type = "text", value, onChange, placeholder }) => (
  <div className="input-group">
    {label && <label>{label}</label>}
    <input type={type} value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} />
  </div>
));

export default Input;
