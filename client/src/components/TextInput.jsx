function TextInput({ maxLength = 500 }) {
  const sampleText = 'Hello! Welcome to the Text-to-Speech App.'
  const characters = sampleText.length
  const words = sampleText.trim() === '' ? 0 : sampleText.trim().split(/\s+/).length

  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        Enter your text:
      </label>
      <textarea
        defaultValue={sampleText}
        rows={6}
        className="w-full rounded-lg border border-slate-300 p-3 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
      />
      <div className="mt-2 flex justify-between text-sm text-slate-500">
        <span>Characters: {characters}/{maxLength}</span>
        <span>Words: {words}</span>
      </div>
    </div>
  )
}

export default TextInput
