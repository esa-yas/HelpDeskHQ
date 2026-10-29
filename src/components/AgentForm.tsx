import { useState } from 'react'
import type { Role, User } from '../types'
import { DEMO_PASSWORD } from '../mock/seed'

export function AgentForm({
  agent,
  onCancel,
  onSave,
}: {
  agent?: User | null
  onCancel: () => void
  onSave: (values: Omit<User, 'id'>) => Promise<void>
}) {
  const [values, setValues] = useState({
    name: agent?.name ?? '',
    email: agent?.email ?? '',
    role: (agent?.role ?? 'agent') as Role,
    title: agent?.title ?? 'Support Agent',
    timezone: agent?.timezone ?? 'America/New_York',
  })
  const [saving, setSaving] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await onSave({
      ...values,
      password: agent?.password ?? DEMO_PASSWORD,
      theme: agent?.theme ?? 'light',
      timezone: values.timezone,
      notificationPrefs: agent?.notificationPrefs ?? {
        email: true,
        desktop: false,
        ticketAssigned: true,
        dailyDigest: false,
      },
    })
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-sm font-semibold">{agent ? 'Edit teammate' : 'Add teammate'}</h2>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Name</span>
        <input
          required
          value={values.name}
          onChange={(e) => setValues({ ...values, name: e.target.value })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Email</span>
        <input
          required
          type="email"
          value={values.email}
          onChange={(e) => setValues({ ...values, email: e.target.value })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Title</span>
        <input
          value={values.title}
          onChange={(e) => setValues({ ...values, title: e.target.value })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Role</span>
        <select
          value={values.role}
          onChange={(e) => setValues({ ...values, role: e.target.value as Role })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        >
          <option value="admin">Admin</option>
          <option value="agent">Agent</option>
          <option value="viewer">Viewer</option>
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Timezone</span>
        <input
          value={values.timezone}
          onChange={(e) => setValues({ ...values, timezone: e.target.value })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-md px-3 py-2 text-sm text-slate-600">
          Cancel
        </button>
        <button type="submit" disabled={saving} className="rounded-md bg-brand-700 px-3 py-2 text-sm font-medium text-white">
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  )
}
