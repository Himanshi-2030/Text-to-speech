import TextInput from './components/TextInput'
import LanguageSelector from './components/LanguageSelector'
import VoiceSelector from './components/VoiceSelector'
import GenerateButton from './components/GenerateButton'
import AudioPlayer from './components/AudioPlayer'
import DownloadButton from './components/DownloadButton'
import ErrorMessage from './components/ErrorMessage'

function App() {
  // Temporary demo values. Real values come in later phases.
  const demoError = 'Example error: Please enter some text.'
  const demoAudioUrl = ''

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center p-4 sm:p-8">
      <div className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-lg">
        <h1 className="mb-6 text-center text-2xl font-bold tracking-wide text-indigo-600">
          TEXT TO SPEECH
        </h1>

        <div className="space-y-5">
          <TextInput />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <LanguageSelector />
            <VoiceSelector />
          </div>

          <GenerateButton />

          <ErrorMessage message={demoError} />

          <hr className="border-slate-200" />

          <AudioPlayer audioUrl={demoAudioUrl} />
          <DownloadButton audioUrl={demoAudioUrl} />
        </div>
      </div>
    </div>
  )
}

export default App
