import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'
import { resetStore } from '../mock/store'
import { storage } from '../mock/storage'

afterEach(() => {
  cleanup()
  storage.clear()
  resetStore()
})
