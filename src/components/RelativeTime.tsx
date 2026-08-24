import { relativeDayLabel } from '../utils/format'

export function RelativeTime({ iso }: { iso: string }) {
  return <span title={iso}>{relativeDayLabel(iso)}</span>
}
