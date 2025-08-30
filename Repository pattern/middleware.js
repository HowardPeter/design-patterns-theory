export function errorHandler(err, req, res, next) {
  console.error(err);

  const statusCode = err.statusCode || 500;
  const message = err.message || "Something went wrong";

  res.status(statusCode).json({
    status: "error",
    message,
  });
  next()
}

export function logRequest(req, res, next) {
  res.on("finish", () => {
    console.log(`${req.method} - ${req.originalUrl}: Status ${res.statusCode}`);
  });
  next();
};