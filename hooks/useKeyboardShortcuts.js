import { useEffect } from 'react'

export function useKeyboardShortcuts(shortcuts) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      const key = event.key.toLowerCase()
      
      // Check if this key has a shortcut
      if (shortcuts[key]) {
        // Prevent default if it's a shortcut (especially for space to prevent scrolling)
        event.preventDefault()
        shortcuts[key](event)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [shortcuts])
}
