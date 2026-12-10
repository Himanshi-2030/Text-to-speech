const languages = [
  'English',
  'Hindi',
  'Gujarati',
  'Marathi',
  'Spanish',
  'French',
  'German',
]

function LanguageSelector() {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-700 mb-2">
        Language:
      </label>
      <select className="w-full rounded-lg border border-slate-300 p-2 bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500">
        {languages.map((lang) => (
          <option key={lang}>{lang}</option>
        ))}
      </select>
    </div>
  )
}

export default LanguageSelector
