function AudioPlayer({ audioUrl }) {
  return (
    <div>
      <h2 className="mb-2 text-sm font-semibold text-slate-700">
        Generated Audio
      </h2>
      <audio controls src={audioUrl} className="w-full">
        Your browser does not support the audio element.
      </audio>
    </div>
  )
}

export default AudioPlayer
