import { Play, Pause, Square, Download } from 'lucide-react'
import { Button } from './Button'

export function Controls({ 
  isRecording, 
  isPaused, 
  isLoading, 
  hasRecording,
  onStart, 
  onPause, 
  onResume, 
  onStop, 
  onDownload 
}) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-center gap-3 flex-wrap">
        {!isRecording && (
          <Button 
            variant="primary" 
            size="lg"
            isLoading={isLoading}
            onClick={onStart}
            aria-label="Start recording"
          >
            <Play className="w-4 h-4" />
            Start Recording
          </Button>
        )}
        
        {isRecording && !isPaused && (
          <Button variant="secondary" size="lg" onClick={onPause} aria-label="Pause recording">
            <Pause className="w-4 h-4" />
            Pause
          </Button>
        )}
        
        {isRecording && isPaused && (
          <Button variant="secondary" size="lg" onClick={onResume} aria-label="Resume recording">
            <Play className="w-4 h-4" />
            Resume
          </Button>
        )}
        
        {isRecording && (
          <Button variant="danger" size="lg" onClick={onStop} aria-label="Stop recording">
            <Square className="w-4 h-4" />
            Stop
          </Button>
        )}
      </div>
      
      {hasRecording && !isRecording && (
        <div className="flex justify-center">
          <Button variant="success" size="lg" onClick={onDownload} aria-label="Download recording">
            <Download className="w-4 h-4" />
            Download Recording
          </Button>
        </div>
      )}
    </div>
  )
}
