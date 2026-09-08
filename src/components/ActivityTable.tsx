import type { Activity, User } from '../types'
import { formatDateTime } from '../utils/format'

export function ActivityTable({ activities, users }: { activities: Activity[]; users: User[] }) {
  const byId = Object.fromEntries(users.map((u) => [u.id, u]))
  const rows = activities.slice(0, 8)

  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
      <div className="border-b border-slate-200 px-4 py-3 text-sm font-semibold dark:border-slate-800">
        Recent activity
      </div>
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-800/60">
          <tr>
            <th className="px-4 py-2 font-medium">When</th>
            <th className="px-4 py-2 font-medium">Actor</th>
            <th className="px-4 py-2 font-medium">Event</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-t border-slate-100 dark:border-slate-800">
              <td className="px-4 py-2 text-slate-500">{formatDateTime(row.createdAt)}</td>
              <td className="px-4 py-2">{byId[row.actorId]?.name ?? 'Unknown'}</td>
              <td className="px-4 py-2 truncate-2 text-slate-700 dark:text-slate-300">{row.message}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
