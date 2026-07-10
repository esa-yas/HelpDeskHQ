export function delay(ms = 220): Promise<void> {
  if (import.meta.env.VITEST) return Promise.resolve()
  const jitter = Math.round(Math.random() * 180)
  return new Promise((resolve) => setTimeout(resolve, ms + jitter))
}
