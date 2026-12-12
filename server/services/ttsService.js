const SARVAM_URL = 'https://api.sarvam.ai/text-to-speech'

const httpError = (status, message) => {
  const err = new Error(message)
  err.status = status
  return err
}

// Sends text to Sarvam and returns an MP3 Buffer
const synthesize = async ({ text, languageCode, speaker }) => {
  const apiKey = process.env.SARVAM_API_KEY
  if (!apiKey || apiKey === 'PASTE_KEY_HERE') {
    throw httpError(503, 'TTS service is not configured')
  }

  let response
  try {
    response = await fetch(SARVAM_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'api-subscription-key': apiKey,
      },
      body: JSON.stringify({
        text,
        target_language_code: languageCode,
        speaker,
        model: 'bulbul:v3',
        output_audio_codec: 'mp3',
      }),
      signal: AbortSignal.timeout(20000),
    })
  } catch (err) {
    console.error('Could not reach Sarvam TTS:', err.message)
    throw httpError(503, 'Could not reach the TTS service')
  }

  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    console.error(`Sarvam error ${response.status}: ${detail}`)

    if (response.status === 401 || response.status === 403) {
      throw httpError(503, 'TTS service rejected the API key')
    }
    if (response.status === 429) {
      throw httpError(429, 'Too many requests to the TTS service. Try again shortly.')
    }
    throw httpError(503, 'TTS service failed to generate audio')
  }

  const data = await response.json()
  if (!data.audios || data.audios.length === 0) {
    throw httpError(503, 'TTS service returned no audio')
  }

  return Buffer.from(data.audios.join(''), 'base64')
}

module.exports = { synthesize }
