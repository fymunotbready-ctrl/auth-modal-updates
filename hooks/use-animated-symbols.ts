import { useCallback } from 'react'

export function useAnimatedSymbols() {
  const enableFullScreen = useCallback(() => {
    // This can be used to enable/disable the full-screen animation
    // Example: useAnimatedSymbols().enableFullScreen() to toggle
    return true
  }, [])

  return {
    enableFullScreen,
  }
}
