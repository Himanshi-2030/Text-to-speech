const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '..', '.env') })

const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const healthRoutes = require('./routes/healthRoutes')
const voiceRoutes = require('./routes/voiceRoutes')
const ttsRoutes = require('./routes/ttsRoutes')
const { notFound, errorHandler } = require('./middleware/errorHandler')
const { ttsLimiter, apiLimiter } = require('./middleware/rateLimiter')
const { AUDIO_DIR, cleanupOldFiles } = require('./utils/audioStorage')

const app = express()
const PORT = process.env.PORT || 5000

// Startup check: warn if the TTS key is missing
const apiKey = process.env.SARVAM_API_KEY
if (!apiKey || apiKey === 'PASTE_KEY_HERE') {
  console.warn('WARNING: SARVAM_API_KEY is missing in .env. Speech generation will fail.')
}

// Behind Render's proxy, trust it so rate limiting sees the real user address
if (process.env.NODE_ENV === 'production') {
  app.set('trust proxy', 1)
}

// Security headers. "cross-origin" lets the React site play and download our audio.
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }))

// Only the websites listed in CLIENT_URL may call this API (comma-separated)
const allowedOrigins = (process.env.CLIENT_URL || 'http://localhost:5173')
  .split(',')
  .map((url) => url.trim())
  .filter(Boolean)
app.use(cors({ origin: allowedOrigins }))

app.use(express.json({ limit: '10kb' }))

app.use('/api', apiLimiter)
app.use('/api/health', healthRoutes)
app.use('/api/voices', voiceRoutes)
app.use('/api/tts', ttsLimiter, ttsRoutes)

// Generated audio is served temporarily and deleted after 10 minutes
app.use('/audio', express.static(AUDIO_DIR))

app.use(notFound)
app.use(errorHandler)

setInterval(cleanupOldFiles, 60 * 1000)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
  console.log(`Allowed website(s): ${allowedOrigins.join(', ')}`)
})
