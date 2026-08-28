import { useState } from 'react'
import type { Customer } from '../types'

export function CustomerForm({
  customer,
  onCancel,
  onSave,
}: {
  customer?: Customer | null
  onCancel: () => void
  onSave: (values: Omit<Customer, 'id' | 'createdAt'>) => Promise<void>
}) {
  const [values, setValues] = useState({
    name: customer?.name ?? '',
    email: customer?.email ?? '',
    company: customer?.company ?? '',
    phone: customer?.phone ?? '',
    notes: customer?.notes ?? '',
    industry: customer?.industry ?? '',
    plan: customer?.plan ?? '',
  })
  const [saving, setSaving] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    await onSave(values)
  }

  return (
    <form onSubmit={submit} className="space-y-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-sm font-semibold">{customer ? 'Edit contact' : 'New contact'}</h2>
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
        <span className="mb-1 block text-sm font-medium">Company</span>
        <input
          required
          value={values.company}
          onChange={(e) => setValues({ ...values, company: e.target.value })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Phone</span>
        <input
          value={values.phone}
          onChange={(e) => setValues({ ...values, phone: e.target.value })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Notes</span>
        <textarea
          value={values.notes}
          onChange={(e) => setValues({ ...values, notes: e.target.value })}
          rows={3}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Industry</span>
        <input
          value={values.industry}
          onChange={(e) => setValues({ ...values, industry: e.target.value })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-sm font-medium">Plan</span>
        <input
          value={values.plan}
          onChange={(e) => setValues({ ...values, plan: e.target.value })}
          className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
        />
      </label>
      <div className="flex justify-end gap-2">
        <button type="button" onClick={onCancel} className="rounded-md px-3 py-2 text-sm text-slate-600">
          Cancel
        </button>
        <button
          type="submit"
          disabled={saving}
          className="rounded-md bg-brand-700 px-3 py-2 text-sm font-medium text-white"
        >
          {saving ? 'Saving…' : 'Save'}
        </button>
      </div>
    </form>
  )
}
