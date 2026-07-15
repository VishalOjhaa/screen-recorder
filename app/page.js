'use client'

import { useState, useEffect } from 'react'
import { useScreenRecorder } from '../hooks/useScreenRecorder'
import { useTimer } from '../hooks/useTimer'
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts'
import { Card } from '../components/Card'
import { Preview } from '../components/Preview'
import { StatusIndicator } from '../components/StatusIndicator'
import { Timer as TimerDisplay } from '../components/Timer'
import { Controls } from '../components/Controls'
import { AudioSourceSelector } from '../components/AudioSourceSelector'

export default function Home() {
  const [stream, setStream] = useState(null)
  const [status, setStatus] = useState('idle')
  const [audioSource, setAudioSource] = useState('mic')
  
  const {
    isRecording,
    isPaused,
    isLoading,
    error,
    recordedBlob,
    startRecording,
    pauseRecording,
    resumeRecording,
    stopRecording,
    downloadRecording,
  } = useScreenRecorder(audioSource)

  const {
    elapsedTime,
    isRunning: timerRunning,
    start: startTimer,
    pause: pauseTimer,
    resume: resumeTimer,
    stop: stopTimer,
    getFormattedTime,
  } = useTimer()

  // Update status based on recording state
  useEffect(() => {
    if (error) {
      setStatus('error')
    } else if (isRecording) {
      setStatus(isPaused ? 'paused' : 'recording')
    } else if (recordedBlob) {
      setStatus('completed')
    } else {
      setStatus('idle')
    }
  }, [isRecording, isPaused, recordedBlob, error])

  // Handle start recording
  const handleStart = async () => {
    try {
      const newStream = await startRecording()
      setStream(newStream)
      startTimer()
    } catch (err) {
      console.error('Failed to start recording:', err)
    }
  }

  // Handle pause recording
  const handlePause = () => {
    pauseRecording()
    pauseTimer()
  }

  // Handle resume recording
  const handleResume = () => {
    resumeRecording()
    resumeTimer()
  }

  // Handle stop recording
  const handleStop = () => {
    stopRecording()
    stopTimer()
    setStream(null)
  }

  // Handle download
  const handleDownload = () => {
    downloadRecording()
  }

  // Keyboard shortcuts
  useKeyboardShortcuts({
    'r': () => {
      if (!isRecording && !recordedBlob) handleStart()
    },
    ' ': () => {
      if (isRecording) {
        isPaused ? handleResume() : handlePause()
      }
    },
    's': () => {
      if (isRecording) handleStop()
    },
    'd': () => {
      if (recordedBlob && !isRecording) handleDownload()
    },
  })
  useEffect(() => {
    if (!isRecording && stream) {
        stopTimer();
        setStream(null);
    }
}, [isRecording]);

  // Cleanup stream on unmount
  useEffect(() => {
    return () => {
      if (stream) {
        stream.getTracks().forEach(track => track.stop())
      }
    }
  }, [stream])

  return (
    <main className="min-h-screen bg-background py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-semibold text-text-primary mb-3 tracking-tight">
            Screen Recorder
          </h1>
          <p className="text-text-secondary text-lg">
            Record your screen and microphone with live preview
          </p>
        </div>

        {/* Main Content */}
        <div className="space-y-6">
          {/* Preview Card */}
          <Card className="p-6">
            <Preview stream={stream} isRecording={isRecording} />
          </Card>

          {/* Controls Card */}
          <Card className="p-6">
            {/* Audio Source Selector */}
            {!isRecording && (
              <div className="mb-6">
                <AudioSourceSelector 
                  selectedSource={audioSource}
                  onSourceChange={setAudioSource}
                />
              </div>
            )}

            {/* Status Bar */}
            <div className="flex items-center justify-between mb-8 pb-6 border-b border-border">
              <StatusIndicator status={status} />
              <TimerDisplay time={getFormattedTime()} />
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-6 p-4 bg-danger/10 border border-danger/30 rounded-lg text-danger text-sm">
                {error}
              </div>
            )}

            {/* Controls */}
            <Controls
              isRecording={isRecording}
              isPaused={isPaused}
              isLoading={isLoading}
              hasRecording={!!recordedBlob}
              onStart={handleStart}
              onPause={handlePause}
              onResume={handleResume}
              onStop={handleStop}
              onDownload={handleDownload}
            />

            {/* Recorded Video Preview */}
            {recordedBlob && !isRecording && (
              <div className="mt-6 pt-6 border-t border-border">
                <p className="text-sm text-text-secondary mb-3">Preview your recording:</p>
                <video
                  controls
                  className="w-full rounded-lg"
                  src={URL.createObjectURL(recordedBlob)}
                />
              </div>
            )}
          </Card>

          {/* Keyboard Shortcuts */}
          <div className="text-center text-text-muted text-sm">
            <p className="mb-2">Keyboard shortcuts:</p>
            <div className="flex items-center justify-center gap-4 flex-wrap">
              <kbd className="px-2 py-1 bg-surfaceHighlight border border-border rounded text-xs">R</kbd>
              <span>Start</span>
              <kbd className="px-2 py-1 bg-surfaceHighlight border border-border rounded text-xs">Space</kbd>
              <span>Pause/Resume</span>
              <kbd className="px-2 py-1 bg-surfaceHighlight border border-border rounded text-xs">S</kbd>
              <span>Stop</span>
              <kbd className="px-2 py-1 bg-surfaceHighlight border border-border rounded text-xs">D</kbd>
              <span>Download</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center mt-12 text-text-muted text-sm">
          <p>Built with Next.js, React, and Tailwind CSS</p>
        </footer>
      </div>
    </main>
  )
}
