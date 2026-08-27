import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { StatusBadge } from './StatusBadge'
import { PriorityBadge } from './PriorityBadge'

describe('badges', () => {
  it('renders ticket status labels', () => {
    render(<StatusBadge status="open" />)
    expect(screen.getByText('Open')).toBeInTheDocument()
  })

  it('renders priority labels', () => {
    render(<PriorityBadge priority="urgent" />)
    expect(screen.getByText('urgent')).toBeInTheDocument()
  })
})
