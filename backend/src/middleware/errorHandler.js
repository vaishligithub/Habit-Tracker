export function notFound(req, res) {
  res.status(404).json({ message: `Route not found: ${req.method} ${req.path}` });
}

export default function errorHandler(error, _req, res, _next) {
  if (error.name === "ValidationError") return res.status(400).json({ message: error.message });
  if (error.name === "CastError") return res.status(400).json({ message: "Invalid resource identifier" });
  if (error.code === 11000) return res.status(409).json({ message: "A record with that value already exists" });
  console.error(error);
  res.status(error.status || 500).json({ message: error.message || "Something went wrong" });
}
