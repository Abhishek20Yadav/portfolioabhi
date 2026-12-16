export function notFound(req, res) {
  res.status(404).json({ message: 'API route not found.' })
}

export function errorHandler(error, req, res, next) {
  console.error(error)
  if (res.headersSent) return next(error)
  res.status(500).json({ message: 'Something went wrong. Please try again later.' })
}
