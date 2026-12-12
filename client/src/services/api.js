import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  timeout: 15000,
})

export const fetchVoices = async () => {
  const response = await api.get('/voices')
  return response.data.voices
}

// Sends text to the backend and returns the full audio address
export const generateSpeech = async ({ text, language, voice }) => {
  try {
    const response = await api.post(
      '/tts',
      { text, language, voice },
      { timeout: 45000 }
    )
    return `${API_URL}${response.data.audioUrl}`
  } catch (err) {
    if (err.response) {
      // The backend answered with an error (400, 429, 503...)
      throw new Error(err.response.data?.error || 'Something went wrong on the server.')
    }
    if (err.code === 'ECONNABORTED') {
      throw new Error('The request took too long. Please try again.')
    }
    // No answer at all: backend is off or the network is down
    throw new Error('Network error. Check your connection and that the server is running.')
  }
}
