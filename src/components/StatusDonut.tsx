import type { TicketStatus } from '../types'

const colors: Record<TicketStatus, string> = {
  open: '#0284c7',
  pending: '#d97706',
  resolved: '#059669',
  closed: '#64748b',
}

export function StatusDonut({ counts }: { counts: Record<TicketStatus, number> }) {
  const slices: TicketStatus[] = ['open', 'pending', 'resolved', 'closed']
  const total = slices.reduce((sum, key) => sum + counts[key], 0) || 1
  const radius = 54
  const circ = 2 * Math.PI * radius
  let offset = 0

  return (
    <div className="flex items-center gap-6 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <svg viewBox="0 0 140 140" className="h-36 w-36" aria-label="Ticket status breakdown">
        <circle cx="70" cy="70" r={radius} fill="none" stroke="#e2e8f0" strokeWidth="16" />
        {slices.map((status) => {
          const len = (counts[status] / total) * circ
          const dash = `${len} ${circ - len}`
          const el = (
            <circle
              key={status}
              cx="70"
              cy="70"
              r={radius}
              fill="none"
              stroke={colors[status]}
              strokeWidth="16"
              strokeDasharray={dash}
              strokeDashoffset={-offset}
              transform="rotate(-90 70 70)"
            />
          )
          offset += len
          return el
        })}
        <text x="70" y="68" textAnchor="middle" className="fill-slate-800 text-xl font-semibold dark:fill-white">
          {slices.reduce((sum, key) => sum + counts[key], 0)}
        </text>
        <text x="70" y="86" textAnchor="middle" className="fill-slate-400 text-[10px]">
          tickets
        </text>
      </svg>
      <ul className="space-y-2 text-sm">
        {slices.map((status) => (
          <li key={status} className="flex items-center gap-2 capitalize">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: colors[status] }} />
            {status}
            <span className="ml-auto text-slate-500">{counts[status]}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
