function TextInput({ text, onChange, onClear, maxLength = 500 }) {
  const characters = text.length
  const words = text.trim() === '' ? 0 : text.trim().split(/\s+/).length
  const nearLimit = characters >= maxLength

  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <label
          htmlFor="tts-text"
          className="text-sm font-semibold text-slate-700"
        >
          Enter your text:
        </label>
        <button
          type="button"
          onClick={onClear}
          className="text-sm font-medium text-indigo-600 hover:underline"
        >
          Clear
        </button>
      </div>

      <textarea
        id="tts-text"
        value={text}
        onChange={(e) => onChange(e.target.value)}
        maxLength={maxLength}
        rows={6}
        placeholder="Type or paste your text here..."
        className="w-full rounded-lg border border-slate-300 p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />

      <div className="mt-2 flex justify-between text-sm">
        <span className={nearLimit ? 'font-semibold text-red-600' : 'text-slate-500'}>
          Characters: {characters}/{maxLength}
        </span>
        <span className="text-slate-500">Words: {words}</span>
      </div>
    </div>
  )
}

export default TextInput
