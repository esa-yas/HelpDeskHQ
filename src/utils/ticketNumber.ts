export function parseTicketNumber(value: string): number {
  const match = value.match(/(\d+)/)
  return match ? Number(match[1]) : 0
}
