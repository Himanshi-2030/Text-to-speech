// 404 for unknown routes
const notFound = (req, res) => {
  res.status(404).json({ success: false, error: 'Route not found' })
}

// Catches any error thrown in the app
// eslint-disable-next-line no-unused-vars
const errorHandler = (err, req, res, next) => {
  console.error(err.message)

  // Bad JSON in the request body
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ success: false, error: 'Invalid JSON in request body' })
  }

  const status = err.status || 500
  res.status(status).json({
    success: false,
    error: status === 500 ? 'Internal server error' : err.message,
  })
}

module.exports = { notFound, errorHandler }
