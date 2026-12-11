function AudioPlayer({ audioUrl }) {
  return (
    <div>
      <h2 className="mb-2 text-sm font-semibold text-slate-700">Generated Audio</h2>
      <audio key={audioUrl} controls src={audioUrl} className="w-full">
        Your browser does not support the audio player.
      </audio>
    </div>
  )
}

export default AudioPlayer
