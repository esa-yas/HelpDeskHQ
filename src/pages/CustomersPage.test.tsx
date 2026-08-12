import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { renderApp, setSession } from '../test/render'

describe('customers and settings', () => {
  it('lists customers and searches them', async () => {
    const user = userEvent.setup()
    await setSession('jordan@helpdeskhq.com')
    renderApp('/customers')
    expect(await screen.findByText('Northstar Analytics')).toBeInTheDocument()
    await user.type(screen.getByLabelText('Search customers'), 'Vesper')
    expect(screen.getByText('Vesper Payments')).toBeInTheDocument()
    expect(screen.queryByText('Northstar Analytics')).not.toBeInTheDocument()
  })

  it('updates the profile on settings', async () => {
    const user = userEvent.setup()
    await setSession('maya@helpdeskhq.com')
    renderApp('/settings')
    const name = await screen.findByLabelText('Name')
    await user.clear(name)
    await user.type(name, 'Maya C.')
    await user.click(screen.getByRole('button', { name: 'Save profile' }))
    expect(await screen.findByText('Saved')).toBeInTheDocument()
  })

  it('toggles theme without a reload', async () => {
    const user = userEvent.setup()
    await setSession('maya@helpdeskhq.com')
    renderApp('/settings')
    await screen.findByRole('heading', { name: 'Settings' })
    expect(document.documentElement.classList.contains('dark')).toBe(false)
    await user.click(screen.getAllByRole('button', { name: 'Toggle color theme' })[0])
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})
