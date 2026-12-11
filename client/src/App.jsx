import { useEffect, useMemo, useState } from 'react'
import TextInput from './components/TextInput'
import LanguageSelector from './components/LanguageSelector'
import VoiceSelector from './components/VoiceSelector'
import GenerateButton from './components/GenerateButton'
import AudioPlayer from './components/AudioPlayer'
import DownloadButton from './components/DownloadButton'
import ErrorMessage from './components/ErrorMessage'
import { fetchVoices } from './services/api'

const MAX_LENGTH = 500

function App() {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [audioUrl, setAudioUrl] = useState('')
  const [loading, setLoading] = useState(false)

  const [allVoices, setAllVoices] = useState([])
  const [voicesLoading, setVoicesLoading] = useState(true)
  const [language, setLanguage] = useState('')
  const [voice, setVoice] = useState('')

  // Load voices from the backend once, when the page opens
  useEffect(() => {
    fetchVoices()
      .then((voices) => {
        setAllVoices(voices)
        if (voices.length > 0) {
          setLanguage(voices[0].language)
          setVoice(voices[0].name)
        }
      })
      .catch(() => {
        setError('Cannot load voices. Make sure the backend server is running.')
      })
      .finally(() => setVoicesLoading(false))
  }, [])

  // Unique list of languages built from the voices
  const languages = useMemo(() => {
    const seen = new Map()
    allVoices.forEach((v) => {
      if (!seen.has(v.language)) {
        seen.set(v.language, { code: v.language, name: v.languageName })
      }
    })
    return Array.from(seen.values())
  }, [allVoices])

  // Only voices for the selected language
  const voicesForLanguage = useMemo(
    () => allVoices.filter((v) => v.language === language),
    [allVoices, language]
  )

  const handleLanguageChange = (code) => {
    setLanguage(code)
    const first = allVoices.find((v) => v.language === code)
    setVoice(first ? first.name : '')
  }

  const handleClear = () => {
    setText('')
    setError('')
    setAudioUrl('')
  }

  const handleGenerate = () => {
    if (text.trim() === '') {
      setError('Please enter some text before generating speech.')
      return
    }
    if (text.length > MAX_LENGTH) {
      setError(`Text is too long. Maximum is ${MAX_LENGTH} characters.`)
      return
    }
    if (!language || !voice) {
      setError('Please select a language and a voice.')
      return
    }

    setError('')
    setLoading(true)

    // Temporary fake delay. The real /api/tts call comes in Phase 6.
    setTimeout(() => {
      setLoading(false)
      setError(`Ready to send: ${language} / ${voice}. TTS is connected in Phase 6.`)
    }, 1000)
  }

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold tracking-wide text-indigo-600">
          TEXT TO SPEECH
        </h1>

        <div className="space-y-5">
          <TextInput
            text={text}
            onChange={setText}
            onClear={handleClear}
            maxLength={MAX_LENGTH}
          />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <LanguageSelector
              languages={languages}
              value={language}
              onChange={handleLanguageChange}
              disabled={voicesLoading || languages.length === 0}
            />
            <VoiceSelector
              voices={voicesForLanguage}
              value={voice}
              onChange={setVoice}
              disabled={voicesLoading || voicesForLanguage.length === 0}
            />
          </div>

          <GenerateButton onClick={handleGenerate} loading={loading} />

          <ErrorMessage message={error} />

          {audioUrl && (
            <>
              <hr className="border-slate-200" />
              <AudioPlayer audioUrl={audioUrl} />
              <DownloadButton audioUrl={audioUrl} />
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default App
