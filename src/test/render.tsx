import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { AuthProvider } from '../auth/AuthContext'
import { StoreProvider } from '../store/StoreContext'
import { ThemeProvider } from '../theme/ThemeContext'
import { authenticate } from '../mock/store'
import { DEMO_PASSWORD } from '../mock/seed'
import { storage } from '../mock/storage'

export async function setSession(email: string) {
  const user = await authenticate(email, DEMO_PASSWORD)
  if (!user) throw new Error('Could not authenticate demo user')
  storage.setItem('helpdeskhq.session', user.id)
}

export function renderApp(path = '/') {
  return render(
    <MemoryRouter
      initialEntries={[path]}
      future={{ v7_startTransition: true, v7_relativeSplatPath: true }}
    >
      <AuthProvider>
        <ThemeProvider>
          <StoreProvider>
            <App />
          </StoreProvider>
        </ThemeProvider>
      </AuthProvider>
    </MemoryRouter>,
  )
}
