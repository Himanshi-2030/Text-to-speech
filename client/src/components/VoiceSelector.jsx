function VoiceSelector({ voices, value, onChange, disabled }) {
  return (
    <div>
      <label
        htmlFor="tts-voice"
        className="block text-sm font-semibold text-slate-700 mb-2"
      >
        Voice:
      </label>
      <select
        id="tts-voice"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full rounded-lg border border-slate-300 p-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
      >
        {voices.map((voice) => (
          <option key={voice.name} value={voice.name}>
            {voice.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default VoiceSelector
