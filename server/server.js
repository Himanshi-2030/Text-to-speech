const path = require('path')
require('dotenv').config({ path: path.join(__dirname, '..', '.env') })

const express = require('express')
const cors = require('cors')
const healthRoutes = require('./routes/healthRoutes')
const voiceRoutes = require('./routes/voiceRoutes')
const ttsRoutes = require('./routes/ttsRoutes')
const { notFound, errorHandler } = require('./middleware/errorHandler')
const { AUDIO_DIR, cleanupOldFiles } = require('./utils/audioStorage')

const app = express()
const PORT = process.env.PORT || 5000

// Only the React dev server may call this API (we tighten this more in Phase 8)
app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json({ limit: '10kb' }))

app.use('/api/health', healthRoutes)
app.use('/api/voices', voiceRoutes)
app.use('/api/tts', ttsRoutes)

// Generated audio is served temporarily and deleted after 10 minutes
app.use('/audio', express.static(AUDIO_DIR))

app.use(notFound)
app.use(errorHandler)

setInterval(cleanupOldFiles, 60 * 1000)

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
