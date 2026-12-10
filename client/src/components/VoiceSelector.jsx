const sampleVoices = ['English Female', 'English Male']

function VoiceSelector() {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        Voice:
      </label>
      <select className="w-full rounded-lg border border-slate-300 p-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
        {sampleVoices.map((voice) => (
          <option key={voice}>{voice}</option>
        ))}
      </select>
    </div>
  )
}

export default VoiceSelector
