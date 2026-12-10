function DownloadButton({ audioUrl }) {
  return (
    <a
      href={audioUrl}
      download="speech.mp3"
      className="block w-full rounded-lg border border-indigo-600 px-4 py-3 text-center font-semibold text-indigo-600 hover:bg-indigo-50 transition"
    >
      Download Audio
    </a>
  )
}

export default DownloadButton
