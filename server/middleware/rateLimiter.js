const rateLimit = require('express-rate-limit')

// Strict limit for the expensive route: each request calls Sarvam
const ttsLimiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  limit: 10, // 10 speech requests per minute per user
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many requests. Please wait a minute and try again.',
  },
})

// Gentle limit for every other API route
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 300,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    error: 'Too many requests. Please try again later.',
  },
})

module.exports = { ttsLimiter, apiLimiter }
