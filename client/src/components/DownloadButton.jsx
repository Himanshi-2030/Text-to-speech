import { useState } from 'react'

function DownloadButton({ audioUrl }) {
  const [downloading, setDownloading] = useState(false)
  const [failed, setFailed] = useState(false)

  const handleDownload = async () => {
    setDownloading(true)
    setFailed(false)
    try {
      const response = await fetch(audioUrl)
      if (!response.ok) throw new Error('Download failed')
      const blob = await response.blob()
      const link = document.createElement('a')
      link.href = URL.createObjectURL(blob)
      link.download = 'speech.mp3'
      document.body.appendChild(link)
      link.click()
      link.remove()
      URL.revokeObjectURL(link.href)
    } catch {
      setFailed(true)
    } finally {
      setDownloading(false)
    }
  }

  return (
    <div>
      <button
        onClick={handleDownload}
        disabled={downloading}
        className="w-full rounded-lg border border-indigo-600 py-3 font-semibold text-indigo-600 hover:bg-indigo-50 disabled:opacity-60"
      >
        {downloading ? 'Downloading...' : 'Download Audio'}
      </button>
      {failed && (
        <p className="mt-2 text-sm text-red-600">
          Download failed. The audio may have expired. Please generate it again.
        </p>
      )}
    </div>
  )
}

export default DownloadButton
