import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp, setSession } from '../test/render'

describe('role-gated navigation', () => {
  it('shows Team for admins', async () => {
    await setSession('maya@helpdeskhq.com')
    renderApp('/')
    expect(await screen.findByRole('link', { name: 'Team' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Tickets' })).toBeInTheDocument()
  })

  it('hides Team and write actions for viewers', async () => {
    await setSession('priya@helpdeskhq.com')
    renderApp('/tickets')
    await screen.findByText('TCK-1042')
    expect(screen.queryByRole('link', { name: 'Team' })).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'New ticket' })).not.toBeInTheDocument()
  })

  it('lets agents work tickets but not open team', async () => {
    await setSession('jordan@helpdeskhq.com')
    renderApp('/tickets')
    await screen.findByRole('button', { name: 'New ticket' })
    expect(screen.queryByRole('link', { name: 'Team' })).not.toBeInTheDocument()
  })

  it('redirects viewers away from /team', async () => {
    await setSession('priya@helpdeskhq.com')
    renderApp('/team')
    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
  })
})
