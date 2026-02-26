"use client"
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  // Default: dark theme active. Toggle adds/removes a 'light' class on <html> to enable light theme.
  const [isLight, setIsLight] = useState(false)

  useEffect(() => {
    const stored = typeof window !== 'undefined' ? localStorage.getItem('theme') : null
    if (stored) {
      const light = stored === 'light'
      setIsLight(light)
      document.documentElement.classList.toggle('light', light)
    } else {
      // default to dark (no class)
      setIsLight(false)
      document.documentElement.classList.remove('light')
    }
  }, [])

  function toggle() {
    const next = !isLight
    setIsLight(next)
    document.documentElement.classList.toggle('light', next)
    localStorage.setItem('theme', next ? 'light' : 'dark')
  }

  return (
    <button onClick={toggle} className="btn btn-ghost">
      {isLight ? '☀️ Light' : '🌙 Dark'}
    </button>
  )
}
