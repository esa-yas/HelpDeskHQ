export function Avatar({ name, size = 'sm' }: { name: string; size?: 'sm' | 'md' }) {
  const dim = size === 'md' ? 'h-9 w-9 text-sm' : 'h-7 w-7 text-[11px]'
  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join('')
  return (
    <span
      className={`inline-flex ${dim} items-center justify-center rounded-full bg-brand-700 font-semibold text-white ring-2 ring-white dark:ring-slate-900`}
    >
      {initials}
    </span>
  )
}
