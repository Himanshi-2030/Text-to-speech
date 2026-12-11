function LanguageSelector({ languages, value, onChange, disabled }) {
  return (
    <div>
      <label
        htmlFor="tts-language"
        className="block text-sm font-semibold text-slate-700 mb-2"
      >
        Language:
      </label>
      <select
        id="tts-language"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
        className="w-full rounded-lg border border-slate-300 p-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:bg-slate-100"
      >
        {languages.map((lang) => (
          <option key={lang.code} value={lang.code}>
            {lang.name}
          </option>
        ))}
      </select>
    </div>
  )
}

export default LanguageSelector
