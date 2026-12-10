// GET /api/voices  (optional filter: /api/voices?language=en-US)
const voices = require('../services/voiceData')

const getVoices = (req, res) => {
  const { language } = req.query

  const result = language
    ? voices.filter((v) => v.language === language)
    : voices

  // Do not send internal voiceId to the browser
  const safeVoices = result.map(({ name, language, languageName, gender }) => ({
    name,
    language,
    languageName,
    gender,
  }))

  res.status(200).json({ voices: safeVoices })
}

module.exports = { getVoices }
