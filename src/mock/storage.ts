const memory = new Map<string, string>()

function fromWindow() {
  try {
    if (typeof window === 'undefined') return null
    window.localStorage.setItem('helpdeskhq.probe', '1')
    window.localStorage.removeItem('helpdeskhq.probe')
    return window.localStorage
  } catch {
    return null
  }
}

export const storage = {
  getItem(key: string) {
    const ls = fromWindow()
    if (ls) return ls.getItem(key)
    return memory.get(key) ?? null
  },
  setItem(key: string, value: string) {
    const ls = fromWindow()
    if (ls) {
      ls.setItem(key, value)
      return
    }
    memory.set(key, value)
  },
  removeItem(key: string) {
    const ls = fromWindow()
    if (ls) {
      ls.removeItem(key)
      return
    }
    memory.delete(key)
  },
  clear() {
    const ls = fromWindow()
    if (ls) {
      ls.clear()
    }
    memory.clear()
  },
}
