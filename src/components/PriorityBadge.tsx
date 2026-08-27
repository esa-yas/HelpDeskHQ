import type { TicketPriority } from '../types'
import { priorityLabel } from '../utils/priority'

const styles: Record<TicketPriority, string> = {
  low: 'bg-slate-100 text-slate-600 dark:bg-slate-700 dark:text-slate-300',
  medium: 'bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300',
  high: 'bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300',
  urgent: 'bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300',
}

export function PriorityBadge({ priority }: { priority: TicketPriority }) {
  return (
    <span className={`inline-flex rounded-full px-2 py-0.5 text-xs font-medium capitalize ${styles[priority]}`}>
      {priorityLabel(priority)}
    </span>
  )
}
