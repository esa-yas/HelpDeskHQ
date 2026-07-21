import type { ReactNode } from 'react'
import { useAuth } from '../auth/AuthContext'
import { canManageTeam, canMutate } from '../utils/roles'

export function RoleGate({
  allow,
  children,
}: {
  allow: 'mutate' | 'admin'
  children: ReactNode
}) {
  const { user } = useAuth()
  const ok = allow === 'admin' ? canManageTeam(user) : canMutate(user)
  if (!ok) return null
  return <>{children}</>
}
