import type { TicketChannel } from '../types'
import { channelLabel } from '../utils/channels'

export function ChannelBadge({ channel }: { channel?: TicketChannel }) {
  if (!channel) return <span className="text-xs text-slate-400">—</span>
  return (
    <span className="inline-flex rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
      {channelLabel(channel)}
    </span>
  )
}
