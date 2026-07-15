import { useState, useEffect, useRef, useCallback } from 'react'

export function useTimer() {
  const [elapsedTime, setElapsedTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)
  const startTimeRef = useRef(null)

  const start = useCallback(() => {
    if (isRunning) return
    
    startTimeRef.current = Date.now() - elapsedTime
    setIsRunning(true)
    
    intervalRef.current = setInterval(() => {
      setElapsedTime(Date.now() - startTimeRef.current)
    }, 100)
  }, [isRunning, elapsedTime])

  const pause = useCallback(() => {
    if (!isRunning) return
    
    clearInterval(intervalRef.current)
    intervalRef.current = null
    setIsRunning(false)
  }, [isRunning])

  const resume = useCallback(() => {
    if (isRunning) return
    start()
  }, [isRunning, start])

  const stop = useCallback(() => {
    pause()
    setElapsedTime(0)
    startTimeRef.current = null
  }, [pause])

  const getFormattedTime = useCallback(() => {
    const totalSeconds = Math.floor(elapsedTime / 1000)
    const minutes = Math.floor(totalSeconds / 60)
    const seconds = totalSeconds % 60
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
  }, [elapsedTime])

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [])

  return {
    elapsedTime,
    isRunning,
    start,
    pause,
    resume,
    stop,
    getFormattedTime,
  }
}
