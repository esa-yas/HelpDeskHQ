import type { Role, User } from '../types'

export function canMutate(user: User | null): boolean {
  return user?.role === 'admin' || user?.role === 'agent'
}

export function canManageTeam(user: User | null): boolean {
  return user?.role === 'admin'
}

export function roleLabel(role: Role): string {
  if (role === 'admin') return 'Admin'
  if (role === 'agent') return 'Agent'
  return 'Viewer'
}

export function isAdmin(user: User | null): boolean {
  return user?.role === 'admin'
}

export function isAgent(user: User | null): boolean {
  return user?.role === 'agent'
}

export function isViewer(user: User | null): boolean {
  return user?.role === 'viewer'
}
