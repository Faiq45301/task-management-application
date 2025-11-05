const ErrorBanner = ({ message }) => {
  if (!message) return null;
  return <div style={{ background: "#ffe5e5", color: "#b30000", padding: "10px", borderRadius: "4px" }}>{message}</div>;
};
export default ErrorBanner;
