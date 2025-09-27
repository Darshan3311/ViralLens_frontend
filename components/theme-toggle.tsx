'use client'

import React, { useEffect, useState } from 'react'
import { Sun, Moon } from 'lucide-react'
import { useTheme } from 'next-themes'
import { Button } from '@/components/ui/button'

export function ThemeToggle() {
  // Guard to avoid hydration mismatches. next-themes updates only on client.
  const { theme, setTheme, resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  const current = theme === 'system' ? resolvedTheme : theme

  function handleClick() {
    // If not mounted yet, do nothing
    if (!mounted) return
    setTheme(current === 'dark' ? 'light' : 'dark')
  }

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={handleClick}
      aria-label={`Toggle theme (currently ${current || 'loading'})`}
      title={`Switch to ${current === 'dark' ? 'light' : 'dark'} mode`}
      className="hover:bg-secondary/50"
    >
      <span className="sr-only">Toggle theme</span>
      {/* Render icons only after mount to prevent mismatch */}
      {mounted ? (
        current === 'dark' ? (
          <Moon className="h-4 w-4 text-blue-400" />
        ) : (
          <Sun className="h-4 w-4 text-yellow-500" />
        )
      ) : (
        // Invisible placeholder keeps layout stable until hydration
        <Sun className="h-4 w-4 opacity-0" />
      )}
    </Button>
  )
}
