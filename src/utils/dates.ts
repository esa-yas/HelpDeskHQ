export function lastNDays(n: number): { key: string; label: string; date: Date }[] {
  const days = []
  for (let i = n - 1; i >= 0; i -= 1) {
    const date = new Date()
    date.setHours(0, 0, 0, 0)
    date.setDate(date.getDate() - i)
    days.push({
      key: dayKey(date.toISOString()),
      label: date.toLocaleDateString(undefined, { weekday: 'short' }),
      date,
    })
  }
  return days
}

export function dayKey(iso: string): string {
  const d = new Date(iso)
  const local = new Date(d.getFullYear(), d.getMonth(), d.getDate())
  const y = local.getFullYear()
  const m = String(local.getMonth() + 1).padStart(2, '0')
  const day = String(local.getDate()).padStart(2, '0')
  return `${y}-${m}-${day}`
}

export function startOfDay(date = new Date()): Date {
  const next = new Date(date)
  next.setHours(0, 0, 0, 0)
  return next
}

export function endOfDay(date = new Date()): Date {
  const next = new Date(date)
  next.setHours(23, 59, 59, 999)
  return next
}

export function inLastDays(iso: string, days: number, now = Date.now()): boolean {
  return now - new Date(iso).getTime() <= days * 86400000
}
