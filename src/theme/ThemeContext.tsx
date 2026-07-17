import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { ThemeMode } from '../types'
import { useAuth } from '../auth/AuthContext'
import { storage } from '../mock/storage'

interface ThemeContextValue {
  theme: ThemeMode
  setTheme: (theme: ThemeMode) => void
  toggleTheme: () => void
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined)

function applyTheme(theme: ThemeMode) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const { user, updateProfile } = useAuth()
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    const stored = storage.getItem('helpdeskhq.theme')
    return stored === 'dark' ? 'dark' : 'light'
  })

  useEffect(() => {
    if (user?.theme) setThemeState(user.theme)
  }, [user?.id, user?.theme])

  useEffect(() => {
    applyTheme(theme)
    storage.setItem('helpdeskhq.theme', theme)
  }, [theme])

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      setTheme(next) {
        setThemeState(next)
        if (user) updateProfile({ theme: next })
      },
      toggleTheme() {
        const next = theme === 'dark' ? 'light' : 'dark'
        setThemeState(next)
        if (user) updateProfile({ theme: next })
      },
    }),
    [theme, user, updateProfile],
  )

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
