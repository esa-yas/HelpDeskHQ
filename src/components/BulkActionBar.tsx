import type { User } from '../types'

export function BulkActionBar({
  count,
  agents,
  onAssign,
  onCloseTickets,
  onClear,
}: {
  count: number
  agents: User[]
  onAssign: (assigneeId: string) => void
  onCloseTickets: () => void
  onClear: () => void
}) {
  if (count === 0) return null

  return (
    <div className="mb-3 flex flex-wrap items-center gap-3 rounded-lg border border-brand-200 bg-brand-50 px-3 py-2 text-sm dark:border-brand-800 dark:bg-brand-900/30">
      <span className="font-medium text-brand-800 dark:text-brand-100">{count} selected in this view</span>
      <label className="flex items-center gap-2">
        <span className="text-xs text-slate-600 dark:text-slate-300">Assign to</span>
        <select
          defaultValue=""
          onChange={(e) => {
            if (e.target.value) onAssign(e.target.value)
            e.target.value = ''
          }}
          className="rounded-md border border-slate-200 bg-white px-2 py-1 text-sm dark:border-slate-700 dark:bg-slate-900"
        >
          <option value="" disabled>
            Choose agent
          </option>
          {agents.map((agent) => (
            <option key={agent.id} value={agent.id}>
              {agent.name}
            </option>
          ))}
        </select>
      </label>
      <button
        type="button"
        onClick={onCloseTickets}
        className="rounded-md bg-slate-800 px-3 py-1.5 text-xs font-medium text-white dark:bg-slate-200 dark:text-slate-900"
      >
        Close selected
      </button>
      <button type="button" onClick={onClear} className="text-xs text-slate-500 hover:underline">
        Clear
      </button>
    </div>
  )
}
