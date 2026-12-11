function GenerateButton({ onClick, loading }) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={loading}
      className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
    >
      {loading ? 'Generating...' : 'Generate Speech'}
    </button>
  )
}

export default GenerateButton
