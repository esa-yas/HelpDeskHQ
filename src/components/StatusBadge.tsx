import type { TicketStatus } from '../types'
import { statusLabel } from '../utils/status'

const styles: Record<TicketStatus, string> = {
  open: 'bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300',
  pending: 'bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300',
  resolved: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300',
  closed: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
}

export function StatusBadge({ status }: { status: TicketStatus }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize ${styles[status]}`}>
      {statusLabel(status)}
    </span>
  )
}
