const TRANSLATE_URL = 'https://api.sarvam.ai/translate'

// Translates text into the target language. Returns the translated string.
// Throws an error if Sarvam fails (the caller decides what to do).
const translateText = async ({ text, targetLanguageCode }) => {
  const apiKey = process.env.SARVAM_API_KEY
  if (!apiKey || apiKey === 'PASTE_KEY_HERE') {
    throw new Error('TTS service is not configured')
  }

  const response = await fetch(TRANSLATE_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'api-subscription-key': apiKey,
    },
    body: JSON.stringify({
      input: text,
            source_language_code: 'en-IN',
      target_language_code: targetLanguageCode,
      model: 'sarvam-translate:v1',
    }),
    signal: AbortSignal.timeout(15000),
  })

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`Sarvam translate error ${response.status}: ${detail}`)
  }

  const data = await response.json()
  if (!data.translated_text) {
    throw new Error(`Sarvam translate returned no text: ${JSON.stringify(data)}`)
  }

  return data.translated_text
}

module.exports = { translateText }
