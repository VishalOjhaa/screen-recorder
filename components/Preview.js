import { Video, Monitor } from 'lucide-react'
import { useEffect, useRef } from 'react'

export function Preview({ stream, isRecording }) {
  const videoRef = useRef(null)

  useEffect(() => {
    if (videoRef.current && stream) {
      videoRef.current.srcObject = stream
      videoRef.current.muted = true
      videoRef.current.play().catch(err => {
        console.error('Failed to play video:', err)
      })
    }
  }, [stream])

  return (
    <div className="relative aspect-video bg-surfaceHighlight rounded-lg overflow-hidden border border-border">
      {stream ? (
        <video
          ref={videoRef}
          autoPlay
          playsInline
          muted
          className="w-full h-full object-contain"
        />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center text-text-muted">
          <Monitor className="w-16 h-16 mb-4 opacity-50" />
          <p className="text-sm">Click "Start Recording" to begin</p>
        </div>
      )}
      
      {isRecording && (
        <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 rounded-full">
          <div className="w-2 h-2 bg-danger rounded-full animate-pulse-slow" />
          <span className="text-xs text-white font-medium">REC</span>
        </div>
      )}
    </div>
  )
}
