const fs = require('fs')
const path = require('path')
const crypto = require('crypto')

const AUDIO_DIR = path.join(__dirname, '..', 'audio')
const MAX_AGE_MS = 10 * 60 * 1000 // delete files after 10 minutes

fs.mkdirSync(AUDIO_DIR, { recursive: true })

const saveAudio = (buffer) => {
  const filename = `${crypto.randomUUID()}.mp3`
  fs.writeFileSync(path.join(AUDIO_DIR, filename), buffer)
  return filename
}

const cleanupOldFiles = () => {
  const now = Date.now()
  fs.readdir(AUDIO_DIR, (err, files) => {
    if (err) return
    files.forEach((file) => {
      const filePath = path.join(AUDIO_DIR, file)
      fs.stat(filePath, (statErr, stats) => {
        if (!statErr && now - stats.mtimeMs > MAX_AGE_MS) {
          fs.unlink(filePath, () => {})
        }
      })
    })
  })
}

module.exports = { AUDIO_DIR, saveAudio, cleanupOldFiles }
