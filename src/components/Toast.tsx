export function Toast({ message, onDismiss }: { message: string; onDismiss: () => void }) {
  if (!message) return null
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-lg bg-slate-900 px-4 py-2 text-sm text-white shadow-panel">
      {message}
      <button type="button" className="ml-3 text-xs text-slate-300" onClick={onDismiss}>
        Dismiss
      </button>
    </div>
  )
}
