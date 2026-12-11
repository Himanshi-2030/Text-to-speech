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
