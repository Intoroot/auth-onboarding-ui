import { useState } from 'react'

export function useTheme() {
  const [theme, setTheme] = useState(() => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark'))

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem('auth-onboarding:theme', next)
    } catch {
      // Private browsing can block storage. The theme still changes until reload.
    }
  }

  return { theme, toggle }
}
