const voices = require('../services/voiceData')
const { synthesize } = require('../services/ttsService')
const { translateText } = require('../services/translateService')
const { saveAudio } = require('../utils/audioStorage')

const MAX_TEXT_LENGTH = 500

// POST /api/tts
const createSpeech = async (req, res, next) => {
  try {
    if (!req.is('application/json')) {
      return res.status(415).json({ success: false, error: 'Content-Type must be application/json' })
    }

    const { text, language, voice } = req.body || {}

    if (typeof text !== 'string' || text.trim() === '') {
      return res.status(400).json({ success: false, error: 'Text must not be empty' })
    }
    if (text.length > MAX_TEXT_LENGTH) {
      return res.status(400).json({ success: false, error: `Text must be at most ${MAX_TEXT_LENGTH} characters` })
    }

    const supportedLanguages = [...new Set(voices.map((v) => v.language))]
    if (typeof language !== 'string' || !supportedLanguages.includes(language)) {
      return res.status(400).json({ success: false, error: 'Unsupported language' })
    }

    const selected = voices.find((v) => v.name === voice)
    if (!selected) {
      return res.status(400).json({ success: false, error: 'Invalid voice' })
    }
    if (selected.language !== language) {
      return res.status(400).json({ success: false, error: 'Voice does not belong to the selected language' })
    }

    // Remove control characters that should not be spoken
    // eslint-disable-next-line no-control-regex
    let cleanText = text.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').trim()

    // Translate English text into the selected language first.
    // English voices speak the text as typed. If translation fails, we log it
    // and speak the original text instead.
    if (selected.language !== 'en-IN') {
      try {
        const translated = await translateText({
          text: cleanText,
          targetLanguageCode: selected.language,
        })
        console.log(`Translated (${selected.language}): "${cleanText}" -> "${translated}"`)
        cleanText = translated.trim()
      } catch (err) {
        console.error('Translation skipped:', err.message)
      }
    }

    const audioBuffer = await synthesize({
      text: cleanText,
      languageCode: selected.language,
      speaker: selected.voiceId,
    })

    const filename = saveAudio(audioBuffer)
    res.status(200).json({ success: true, audioUrl: `/audio/${filename}` })
  } catch (err) {
    next(err)
  }
}

module.exports = { createSpeech }
