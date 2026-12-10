// GET /api/health
const getHealth = (req, res) => {
  res.status(200).json({
    success: true,
    status: 'ok',
    message: 'Text-to-Speech server is running',
    time: new Date().toISOString(),
  })
}

module.exports = { getHealth }
