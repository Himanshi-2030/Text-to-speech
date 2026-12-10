import { useState } from 'react'
import TextInput from './components/TextInput'
import LanguageSelector from './components/LanguageSelector'
import VoiceSelector from './components/VoiceSelector'
import GenerateButton from './components/GenerateButton'
import AudioPlayer from './components/AudioPlayer'
import DownloadButton from './components/DownloadButton'
import ErrorMessage from './components/ErrorMessage'

const MAX_LENGTH = 500

function App() {
  const [text, setText] = useState('')
  const [error, setError] = useState('')
  const [audioUrl, setAudioUrl] = useState('')
  const [loading, setLoading] = useState(false)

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

    setError('')
    setLoading(true)

    // Temporary fake delay. The real backend call comes in later phases.
    setTimeout(() => {
      setLoading(false)
      setError('Backend not connected yet. This is expected in Phase 3.')
    }, 1500)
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
            <LanguageSelector />
            <VoiceSelector />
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
