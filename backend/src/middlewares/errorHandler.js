
export function errorHandler(err, req, res, next) {
  console.error("❌ [ErrorHandler] Internal Error:", err);

  const status = err.status || 500;
  const message =
    err.message ||
    (err.detail ? err.detail : "Internal Server Error");

  res.status(status).json({
    success: false,
    error: message,
    stack: process.env.NODE_ENV === "development" ? err.stack : undefined,
  });
}
