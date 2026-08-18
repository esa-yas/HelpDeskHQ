export function unique<T>(items: T[]): T[] {
  return [...new Set(items)]
}

export function countBy<T>(items: T[], key: (item: T) => string): Record<string, number> {
  const counts: Record<string, number> = {}
  items.forEach((item) => {
    const k = key(item)
    counts[k] = (counts[k] ?? 0) + 1
  })
  return counts
}

export function groupBy<T>(items: T[], key: (item: T) => string): Record<string, T[]> {
  const groups: Record<string, T[]> = {}
  items.forEach((item) => {
    const k = key(item)
    groups[k] = groups[k] ?? []
    groups[k].push(item)
  })
  return groups
}
