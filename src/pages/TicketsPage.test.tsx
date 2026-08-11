import { screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp, setSession } from '../test/render'

describe('tickets', () => {
  it('renders the ticket list', async () => {
    await setSession('jordan@helpdeskhq.com')
    renderApp('/tickets')
    expect(await screen.findByText('TCK-1042')).toBeInTheDocument()
    expect(screen.getByText('SSO login loop after Okta update')).toBeInTheDocument()
  })

  it('filters tickets by search and status', async () => {
    const user = userEvent.setup()
    await setSession('jordan@helpdeskhq.com')
    renderApp('/tickets')
    await screen.findByText('TCK-1042')
    await user.type(screen.getByLabelText('Search tickets'), 'SSO')
    expect(screen.getByText('TCK-1042')).toBeInTheDocument()
    expect(screen.queryByText('TCK-1041')).not.toBeInTheDocument()

    await user.clear(screen.getByLabelText('Search tickets'))
    await user.selectOptions(screen.getByLabelText('Status'), 'closed')
    await waitFor(() => {
      expect(screen.queryByText('TCK-1042')).not.toBeInTheDocument()
    })
    expect(screen.getByText('TCK-1033')).toBeInTheDocument()
  })

  it('creates a ticket from the slide-over', async () => {
    const user = userEvent.setup()
    await setSession('jordan@helpdeskhq.com')
    renderApp('/tickets')
    await screen.findByText('TCK-1042')
    await user.click(screen.getByRole('button', { name: 'New ticket' }))
    const panel = screen.getByRole('heading', { name: 'New ticket' }).closest('aside')
    expect(panel).toBeTruthy()
    const subject = within(panel as HTMLElement).getByLabelText('Subject')
    await user.clear(subject)
    await user.type(subject, 'Printer offline in receiving')
    await user.click(within(panel as HTMLElement).getByRole('button', { name: 'Save ticket' }))
    expect(await screen.findByText('Printer offline in receiving')).toBeInTheDocument()
    expect(screen.getByText('TCK-1043')).toBeInTheDocument()
  })
})
