import { useState } from 'react'
import type { Customer, Ticket, TicketChannel, TicketPriority, TicketStatus, User } from '../types'

interface TicketFormValues {
  subject: string
  description: string
  status: TicketStatus
  priority: TicketPriority
  customerId: string
  assigneeId: string
  channel: TicketChannel
}

export function TicketSlideOver({
  ticket,
  customers,
  agents,
  onClose,
  onSave,
}: {
  ticket: Ticket | null
  customers: Customer[]
  agents: User[]
  onClose: () => void
  onSave: (values: TicketFormValues) => Promise<void>
}) {
  const [values, setValues] = useState<TicketFormValues>({
    subject: ticket?.subject ?? '',
    description: ticket?.description ?? '',
    status: ticket?.status ?? 'open',
    priority: ticket?.priority ?? 'medium',
    customerId: ticket?.customerId ?? customers[0]?.id ?? '',
    assigneeId: ticket?.assigneeId ?? '',
    channel: ticket?.channel ?? 'portal',
  })
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!values.subject.trim() || !values.customerId) {
      setError('Subject and customer are required')
      return
    }
    setSaving(true)
    setError('')
    try {
      await onSave(values)
      onClose()
    } catch {
      setError('Could not save ticket')
      setSaving(false)
    }
  }

  return (
    <div className="fixed inset-0 z-40 flex justify-end">
      <button type="button" className="absolute inset-0 bg-slate-900/40" aria-label="Close panel" onClick={onClose} />
      <aside className="relative z-10 flex h-full w-full max-w-lg flex-col bg-white shadow-panel dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            {ticket ? `Edit ${ticket.number}` : 'New ticket'}
          </h2>
          <button type="button" onClick={onClose} className="text-sm text-slate-500 hover:text-slate-800">
            Close
          </button>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-1 flex-col gap-4 overflow-auto p-5">
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Subject</span>
            <input
              value={values.subject}
              onChange={(e) => setValues({ ...values, subject: e.target.value })}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Description</span>
            <textarea
              value={values.description}
              onChange={(e) => setValues({ ...values, description: e.target.value })}
              rows={5}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Customer</span>
            <select
              value={values.customerId}
              onChange={(e) => setValues({ ...values, customerId: e.target.value })}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              {customers.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name} · {c.company}
                </option>
              ))}
            </select>
          </label>
          <div className="grid grid-cols-2 gap-3">
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Status</span>
              <select
                value={values.status}
                onChange={(e) => setValues({ ...values, status: e.target.value as TicketStatus })}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="open">Open</option>
                <option value="pending">Pending</option>
                <option value="resolved">Resolved</option>
                <option value="closed">Closed</option>
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block text-sm font-medium">Priority</span>
              <select
                value={values.priority}
                onChange={(e) => setValues({ ...values, priority: e.target.value as TicketPriority })}
                className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="urgent">Urgent</option>
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Channel</span>
            <select
              value={values.channel}
              onChange={(e) => setValues({ ...values, channel: e.target.value as TicketChannel })}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="email">Email</option>
              <option value="chat">Chat</option>
              <option value="phone">Phone</option>
              <option value="portal">Portal</option>
            </select>
          </label>
          <label className="block">
            <span className="mb-1 block text-sm font-medium">Assignee</span>
            <select
              value={values.assigneeId}
              onChange={(e) => setValues({ ...values, assigneeId: e.target.value })}
              className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-950"
            >
              <option value="">Unassigned</option>
              {agents.map((agent) => (
                <option key={agent.id} value={agent.id}>
                  {agent.name}
                </option>
              ))}
            </select>
          </label>
          {error ? <p className="text-sm text-rose-600">{error}</p> : null}
          <div className="mt-auto flex justify-end gap-2 pt-4">
            <button type="button" onClick={onClose} className="rounded-md px-3 py-2 text-sm text-slate-600">
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-md bg-brand-700 px-4 py-2 text-sm font-medium text-white hover:bg-brand-800 disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Save ticket'}
            </button>
          </div>
        </form>
      </aside>
    </div>
  )
}
