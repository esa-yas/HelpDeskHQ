import { screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { renderApp, setSession } from '../test/render'

describe('dashboard', () => {
  it('renders KPI cards, donut, bar chart, and activity', async () => {
    await setSession('maya@helpdeskhq.com')
    renderApp('/')
    expect(await screen.findByRole('heading', { name: 'Dashboard' })).toBeInTheDocument()
    expect(screen.getByText('Open')).toBeInTheDocument()
    expect(screen.getByText('Pending')).toBeInTheDocument()
    expect(screen.getByText('Resolved this week')).toBeInTheDocument()
    expect(screen.getByText('Unassigned')).toBeInTheDocument()
    expect(screen.getByLabelText('Ticket status breakdown')).toBeInTheDocument()
    expect(screen.getByText('Tickets opened · last 7 days')).toBeInTheDocument()
    expect(screen.getByText('Recent activity')).toBeInTheDocument()
  })
})
