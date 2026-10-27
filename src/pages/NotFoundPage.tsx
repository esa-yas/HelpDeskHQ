import { Link } from 'react-router-dom'

export function NotFoundPage() {
  return (
    <div className="flex min-h-full flex-col items-center justify-center p-8 text-center">
      <h1 className="text-2xl font-semibold">Page not found</h1>
      <p className="mt-2 text-sm text-slate-500">That page is not in this workspace.</p>
      <Link to="/" className="mt-4 text-sm font-medium text-brand-700 hover:underline">
        Go to dashboard
      </Link>
    </div>
  )
}
