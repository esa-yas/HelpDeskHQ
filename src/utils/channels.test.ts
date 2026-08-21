import { describe, expect, it } from 'vitest'
import { channelLabel, TICKET_CHANNELS } from './channels'

describe('channels', () => {
  it('labels each intake channel', () => {
    expect(channelLabel('email')).toBe('Email')
    expect(channelLabel('portal')).toBe('Portal')
    expect(TICKET_CHANNELS).toContain('chat')
  })
})
