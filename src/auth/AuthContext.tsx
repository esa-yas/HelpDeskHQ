import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { NotificationPrefs, ThemeMode, User } from '../types'
import * as api from '../mock/store'
import { storage } from '../mock/storage'

const SESSION_KEY = 'helpdeskhq.session'

interface AuthContextValue {
  user: User | null
  ready: boolean
  login: (email: string, password: string) => Promise<User>
  logout: () => void
  updateProfile: (patch: Partial<Pick<User, 'name' | 'email' | 'theme' | 'notificationPrefs'>>) => Promise<void>
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const id = storage.getItem(SESSION_KEY)
    if (!id) {
      setReady(true)
      return
    }
    api.getUser(id).then((found) => {
      setUser(found ?? null)
      if (!found) storage.removeItem(SESSION_KEY)
      setReady(true)
    })
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      ready,
      async login(email, password) {
        const found = await api.authenticate(email, password)
        if (!found) throw new Error('Invalid email or password')
        storage.setItem(SESSION_KEY, found.id)
        setUser(found)
        return found
      },
      logout() {
        storage.removeItem(SESSION_KEY)
        setUser(null)
      },
      async updateProfile(patch) {
        if (!user) return
        const prefs: NotificationPrefs = patch.notificationPrefs
          ? { ...user.notificationPrefs, ...patch.notificationPrefs }
          : user.notificationPrefs
        const updated = await api.updateUser(user.id, { ...patch, notificationPrefs: prefs })
        setUser(updated)
      },
    }),
    [user, ready],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

export function applyUserTheme(theme: ThemeMode) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
}
