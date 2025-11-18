/**
 * Fake Streaming Utility
 * Simulates typing effect on client-side without backend changes
 * Provides natural reading experience by progressively revealing text
 */

interface StreamingOptions {
  baseSpeed?: number // Base characters per interval (default: 2)
  interval?: number // Milliseconds between updates (default: 30ms)
  onChunk?: (chunk: string) => void // Callback for each chunk
  onComplete?: () => void // Callback when streaming completes
}

/**
 * Simulates streaming effect for text content
 * @param fullText - Complete text to stream
 * @param options - Streaming configuration
 * @returns Cleanup function to stop streaming
 */
export const createTextStream = (
  fullText: string,
  options: StreamingOptions = {},
): (() => void) => {
  const {
    baseSpeed = 2,
    interval = 30,
    onChunk = () => {},
    onComplete = () => {},
  } = options

  let currentIndex = 0
  let intervalId: NodeJS.Timeout | null = null

  const stream = () => {
    if (currentIndex >= fullText.length) {
      if (intervalId) clearInterval(intervalId)
      onComplete()
      return
    }

    // Variable speed based on punctuation
    const currentChar = fullText[currentIndex]
    let charsToAdd = baseSpeed

    // Slow down at sentence endings for natural reading
    if (currentChar === '.' || currentChar === '!' || currentChar === '?') {
      charsToAdd = 1
    }
    // Slight pause at commas
    else if (currentChar === ',' || currentChar === ';') {
      charsToAdd = Math.max(1, baseSpeed - 1)
    }
    // Faster for spaces
    else if (currentChar === ' ') {
      charsToAdd = baseSpeed + 1
    }

    const chunk = fullText.slice(currentIndex, currentIndex + charsToAdd)
    currentIndex += charsToAdd

    onChunk(chunk)
  }

  // Start streaming
  intervalId = setInterval(stream, interval)

  // Return cleanup function
  return () => {
    if (intervalId) {
      clearInterval(intervalId)
      intervalId = null
    }
  }
}

/**
 * Custom hook for text streaming in React components
 * @param fullText - Complete text to stream
 * @param options - Streaming configuration
 * @returns Current streamed text and streaming state
 */
export const useTextStreaming = (
  fullText: string,
  options: StreamingOptions = {},
): { streamedText: string; isStreaming: boolean } => {
  const [streamedText, setStreamedText] = React.useState('')
  const [isStreaming, setIsStreaming] = React.useState(true)

  React.useEffect(() => {
    setStreamedText('')
    setIsStreaming(true)

    const cleanup = createTextStream(fullText, {
      ...options,
      onChunk: (chunk) => {
        setStreamedText((prev) => prev + chunk)
        options.onChunk?.(chunk)
      },
      onComplete: () => {
        setIsStreaming(false)
        options.onComplete?.()
      },
    })

    return cleanup
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fullText]) // Only re-run when fullText changes, not options

  return { streamedText, isStreaming }
}

// Note: Import React in components that use useTextStreaming
import React from 'react'
