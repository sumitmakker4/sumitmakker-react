import React, { useEffect, useState } from 'react'

// Cycles through words in place. All words share one grid cell, so the
// width is always the widest word and the line never jumps.
export default function RotatingWord({ words, interval = 2200, className = '', wordClassName = '' }) {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setIndex(i => (i + 1) % words.length), interval)
    return () => clearInterval(id)
  }, [words.length, interval])

  return (
    <span className={`inline-grid align-bottom ${className}`} aria-hidden='true'>
      {words.map((word, i) => (
        <span
          key={word}
          className={`col-start-1 row-start-1 whitespace-nowrap ${wordClassName} transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            i === index
              ? 'translate-y-0 opacity-100 blur-0'
              : i === (index - 1 + words.length) % words.length
                ? '-translate-y-[45%] opacity-0 blur-sm'
                : 'translate-y-[45%] opacity-0 blur-sm'
          }`}
        >
          {word}
        </span>
      ))}
    </span>
  )
}
