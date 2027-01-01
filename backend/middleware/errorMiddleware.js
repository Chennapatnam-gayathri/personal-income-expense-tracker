export function notFound(req, res, next) {
  res.status(404).json({ success: false, message: `Route not found: ${req.originalUrl}` });
}

export function errorHandler(error, req, res, next) {
  let status = error.statusCode || res.statusCode || 500;
  if (status < 400) status = 500;

  if (error.code === 11000) {
    status = 409;
  }

  res.status(status).json({
    success: false,
    message: error.message || 'Server error',
    ...(process.env.NODE_ENV !== 'production' && error.stack ? { stack: error.stack } : {})
  });
}
