import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp, setSession } from '../test/render'

describe('ticket detail', () => {
  it('shows comments and posts a new one', async () => {
    const user = userEvent.setup()
    await setSession('alex@helpdeskhq.com')
    renderApp('/tickets/tck-1042')
    expect(await screen.findByText('SSO login loop after Okta update')).toBeInTheDocument()
    expect(
      await screen.findByText(/Reproduced on a finance sandbox user/),
    ).toBeInTheDocument()
    await user.type(screen.getByLabelText('Add a comment'), 'Cert rotation is scheduled for noon.')
    await user.click(screen.getByRole('button', { name: 'Post comment' }))
    expect(await screen.findByText('Cert rotation is scheduled for noon.')).toBeInTheDocument()
  })
})
