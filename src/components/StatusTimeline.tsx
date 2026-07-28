import type { TimelineEvent, User } from '../types'
import { formatDateTime } from '../utils/format'

export function StatusTimeline({ events, users }: { events: TimelineEvent[]; users: User[] }) {
  const byId = Object.fromEntries(users.map((u) => [u.id, u]))
  const ordered = [...events].sort((a, b) => a.createdAt.localeCompare(b.createdAt))

  return (
    <section>
      <h3 className="mb-3 text-sm font-semibold text-slate-800 dark:text-slate-100">Timeline</h3>
      {ordered.length === 0 ? (
        <p className="text-sm text-slate-500">No history yet.</p>
      ) : (
        <ol className="space-y-3 border-l border-slate-200 pl-4 dark:border-slate-700">
          {ordered.map((event) => (
            <li key={event.id} className="relative">
              <span className="absolute -left-[21px] mt-1 h-2.5 w-2.5 rounded-full bg-brand-600" />
              <div className="text-sm text-slate-700 dark:text-slate-200">{event.message}</div>
              <div className="text-xs text-slate-400">
                {byId[event.actorId]?.name ?? 'System'} · {formatDateTime(event.createdAt)}
              </div>
            </li>
          ))}
        </ol>
      )}
    </section>
  )
}
