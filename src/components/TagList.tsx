export function TagList({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null
  return (
    <div className="flex flex-wrap gap-1">
      {tags.map((tag) => (
        <span key={tag} className="rounded bg-brand-50 px-1.5 py-0.5 text-[11px] text-brand-800 dark:bg-brand-900/40 dark:text-brand-100">
          {tag}
        </span>
      ))}
    </div>
  )
}
