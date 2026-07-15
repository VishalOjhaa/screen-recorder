import { useState, useRef, useCallback, useEffect } from 'react'

export function useScreenRecorder(audioSource = 'mic') {
  const [isRecording, setIsRecording] = useState(false)
  const [isPaused, setIsPaused] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [recordedBlob, setRecordedBlob] = useState(null)
  
  const mediaRecorderRef = useRef(null)
  const streamRef = useRef(null)
  const chunksRef = useRef([])
  const audioSourceRef = useRef(audioSource)
  const micStreamRef = useRef(null)
  const screenStreamRef = useRef(null)
  const isStoppingRef = useRef(false)

  // Update audio source ref when it changes
  useEffect(() => {
    audioSourceRef.current = audioSource
  }, [audioSource])

  const getSupportedMimeType = useCallback(() => {
    const types = [
      'video/webm;codecs=vp9,opus',
      'video/webm;codecs=vp8,opus',
      'video/webm;codecs=vp9',
      'video/webm;codecs=vp8',
      'video/webm',
    ]
    
    for (const type of types) {
      if (MediaRecorder.isTypeSupported(type)) {
        return type
      }
    }
    return 'video/webm'
  }, [])

  const cleanup = useCallback(() => {
    // Close audio context if it exists
    if (streamRef.current && streamRef.current._audioContext) {
      try {
        streamRef.current._audioContext.close()
      } catch (e) {
        console.warn('Failed to close audio context:', e)
      }
      streamRef.current._audioContext = null
    }
    
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach(track => track.stop())
      screenStreamRef.current = null
    }
    
    if (micStreamRef.current) {
      micStreamRef.current.getTracks().forEach(track => track.stop())
      micStreamRef.current = null
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    if (mediaRecorderRef.current) {
      mediaRecorderRef.current = null
    }
    chunksRef.current = []
  }, [])

  const startRecording = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      
      const currentAudioSource = audioSourceRef.current
      
      // Get screen stream
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: {
          displaySurface: 'monitor',
          frameRate: 30,
        },
        audio: currentAudioSource === 'system' || currentAudioSource === 'both',
      })
      screenStreamRef.current = screenStream

      let audioTracks = []
      let audioContext = null
      let destination = null

      // Handle audio mixing for "both" option
      if (currentAudioSource === 'both') {
        try {
          // Get microphone stream
          const micStream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              sampleRate: 44100,
            },
          })
          micStreamRef.current = micStream

          // Check if we got system audio from screen share
          const systemAudioTracks = screenStream.getAudioTracks()
          
          console.log('System audio tracks:', systemAudioTracks.length)
          console.log('Microphone audio tracks:', micStream.getAudioTracks().length)
          
          if (systemAudioTracks.length > 0 && micStream.getAudioTracks().length > 0) {
            // Mix both audio sources using Web Audio API
            audioContext = new (window.AudioContext || window.webkitAudioContext)()
            destination = audioContext.createMediaStreamDestination()

            // Create sources for both audio streams
            const systemSource = audioContext.createMediaStreamSource(
              new MediaStream(systemAudioTracks)
            )
            const micSource = audioContext.createMediaStreamSource(micStream)

            // Create gain nodes for volume control
            const systemGain = audioContext.createGain()
            const micGain = audioContext.createGain()

            // Set volumes (adjust as needed)
            systemGain.gain.value = 1.0
            micGain.gain.value = 1.0

            // Connect sources to gain nodes
            systemSource.connect(systemGain)
            micSource.connect(micGain)

            // Connect gain nodes to destination
            systemGain.connect(destination)
            micGain.connect(destination)

            // Use the mixed audio
            audioTracks = destination.stream.getAudioTracks()
            console.log('Using mixed audio tracks')
          } else if (micStream.getAudioTracks().length > 0) {
            // Only microphone available (user didn't check "Share audio")
            audioTracks = micStream.getAudioTracks()
            console.log('Using microphone only')
          } else if (systemAudioTracks.length > 0) {
            // Only system audio available (microphone failed)
            audioTracks = systemAudioTracks
            console.log('Using system audio only')
          }
        } catch (audioErr) {
          console.warn('Failed to get microphone audio:', audioErr)
          // Fall back to system audio only
          audioTracks = screenStream.getAudioTracks()
          console.log('Fallback to system audio only')
        }
      } else if (currentAudioSource === 'mic') {
        // Microphone only
        try {
          const audioStream = await navigator.mediaDevices.getUserMedia({
            audio: {
              echoCancellation: true,
              noiseSuppression: true,
              sampleRate: 44100,
            },
          })
          micStreamRef.current = audioStream
          audioTracks = audioStream.getAudioTracks()
        } catch (audioErr) {
          throw new Error('Microphone access denied or not available')
        }
      } else if (currentAudioSource === 'system') {
        // System audio only
        audioTracks = screenStream.getAudioTracks()
      }

      // Combine streams
      const tracks = [
        ...screenStream.getVideoTracks(),
        ...audioTracks,
      ]
      const combinedStream = new MediaStream(tracks)
      streamRef.current = combinedStream

      // Store audio context for cleanup
      if (audioContext) {
        streamRef.current._audioContext = audioContext
      }

      // Set up MediaRecorder
      const mimeType = getSupportedMimeType()
      const mediaRecorder = new MediaRecorder(combinedStream, { mimeType })
      mediaRecorderRef.current = mediaRecorder

      mediaRecorder.ondataavailable = (event) => {
        if (event.data && event.data.size > 0) {
          chunksRef.current.push(event.data)
        }
      }

      mediaRecorder.onstop = () => {
        if (chunksRef.current.length > 0) {
          const blob = new Blob(chunksRef.current, { type: mimeType })
          setRecordedBlob(blob)
        }
        chunksRef.current = []
        // Cleanup after blob is created
        setTimeout(() => cleanup(), 50)
      }

      // Handle screen share end (when user stops from browser dialog)
      screenStream.getVideoTracks()[0].onended = () => {
        console.log('Screen share ended from browser')
        if (mediaRecorder.state !== 'inactive') {
          // Let stopRecording handle the cleanup
          stopRecording()
        }
        // Clear screen stream ref to prevent double cleanup
        screenStreamRef.current = null
      }

      mediaRecorder.start(100)
      setIsRecording(true)
      setIsPaused(false)
      setRecordedBlob(null)

      return combinedStream
    } catch (err) {
      setError(err.message || 'Failed to start recording')
      cleanup()
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [getSupportedMimeType, cleanup])

  const pauseRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'recording') {
      mediaRecorderRef.current.pause()
      setIsPaused(true)
    }
  }, [])

  const resumeRecording = useCallback(() => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === 'paused') {
      mediaRecorderRef.current.resume()
      setIsPaused(false)
    }
  }, [])

  const stopRecording = useCallback(() => {
    // Prevent double stop
    if (isStoppingRef.current) return
    isStoppingRef.current = true
    
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      // Request final data chunk before stopping
      if (mediaRecorderRef.current.state === 'recording') {
        mediaRecorderRef.current.requestData()
      }
      mediaRecorderRef.current.stop()
    }
    // Stop the screen share to dismiss browser dialog
    if (screenStreamRef.current) {
      screenStreamRef.current.getTracks().forEach(track => track.stop())
      screenStreamRef.current = null
    }
    // Don't call cleanup here - let onstop handle it
    setIsRecording(false)
    setIsPaused(false)
    
    // Reset stopping flag after a delay
    setTimeout(() => {
      isStoppingRef.current = false
    }, 100)
  }, [])

  const downloadRecording = useCallback(() => {
    if (!recordedBlob) return

    const url = URL.createObjectURL(recordedBlob)
    const a = document.createElement('a')
    a.href = url
    a.download = `recording-${new Date().toISOString().slice(0, 19).replace(/:/g, '-')}.webm`
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }, [recordedBlob])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      cleanup()
    }
  }, [cleanup])

  return {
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
  }
}
