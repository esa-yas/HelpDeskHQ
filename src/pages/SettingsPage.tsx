import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { PageHeader } from '../components/PageHeader'
import { ThemeToggle } from '../components/ThemeToggle'
import { useTheme } from '../theme/ThemeContext'
import type { NotificationPrefs } from '../types'

export function SettingsPage() {
  const { user, updateProfile } = useAuth()
  const { theme, setTheme } = useTheme()
  const [name, setName] = useState(user?.name ?? '')
  const [email, setEmail] = useState(user?.email ?? '')
  const [prefs, setPrefs] = useState<NotificationPrefs>(
    user?.notificationPrefs ?? { email: true, desktop: false, ticketAssigned: true, dailyDigest: false, slack: false },
  )
  const [saved, setSaved] = useState(false)

  async function saveProfile(e: React.FormEvent) {
    e.preventDefault()
    await updateProfile({ name, email })
    setSaved(true)
  }

  async function savePrefs(next: NotificationPrefs) {
    setPrefs(next)
    await updateProfile({ notificationPrefs: next })
  }

  return (
    <div className="max-w-2xl">
      <PageHeader title="Settings" subtitle="Profile, appearance, and notification preferences" />
      <form
        onSubmit={saveProfile}
        className="mb-6 space-y-3 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
      >
        <h2 className="text-sm font-semibold">Profile</h2>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Name</span>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-sm font-medium">Email</span>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
          />
        </label>
        <div className="text-xs capitalize text-slate-500">Role: {user?.role}</div>
        <button type="submit" className="rounded-md bg-brand-700 px-3 py-2 text-sm font-medium text-white">
          Save profile
        </button>
        {saved ? <span className="ml-2 text-xs text-emerald-600">Saved</span> : null}
      </form>

      <div className="mb-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-sm font-semibold">Theme</h2>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="theme"
              checked={theme === 'light'}
              onChange={() => setTheme('light')}
            />
            Light
          </label>
          <label className="flex items-center gap-2 text-sm">
            <input
              type="radio"
              name="theme"
              checked={theme === 'dark'}
              onChange={() => setTheme('dark')}
            />
            Dark
          </label>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="mb-3 text-sm font-semibold">Notifications</h2>
        <label className="mb-2 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={prefs.email}
            onChange={(e) => savePrefs({ ...prefs, email: e.target.checked })}
          />
          Email alerts
        </label>
        <label className="mb-2 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={prefs.desktop}
            onChange={(e) => savePrefs({ ...prefs, desktop: e.target.checked })}
          />
          Desktop notifications
        </label>
        <label className="mb-2 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={prefs.ticketAssigned}
            onChange={(e) => savePrefs({ ...prefs, ticketAssigned: e.target.checked })}
          />
          When a ticket is assigned to me
        </label>
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={prefs.dailyDigest}
            onChange={(e) => savePrefs({ ...prefs, dailyDigest: e.target.checked })}
          />
          Daily digest
        </label>
        <label className="mt-2 flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={Boolean(prefs.slack)}
            onChange={(e) => savePrefs({ ...prefs, slack: e.target.checked })}
          />
          Slack alerts
        </label>
      </div>
    </div>
  )
}
