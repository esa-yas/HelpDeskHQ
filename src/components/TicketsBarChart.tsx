export function TicketsBarChart({
  points,
}: {
  points: { label: string; value: number }[]
}) {
  const max = Math.max(1, ...points.map((p) => p.value))

  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
      <h3 className="mb-4 text-sm font-semibold text-slate-800 dark:text-slate-100">Tickets opened · last 7 days</h3>
      <div className="flex h-40 items-end gap-3">
        {points.map((point) => (
          <div key={point.label} className="flex flex-1 flex-col items-center gap-2">
            <div className="flex h-32 w-full items-end justify-center">
              <div
                className="w-7 rounded-t-md bg-brand-600"
                style={{ height: `${(point.value / max) * 100}%`, minHeight: point.value ? 6 : 0 }}
                title={`${point.label}: ${point.value}`}
              />
            </div>
            <div className="text-[11px] text-slate-500">{point.label}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
