import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { ThemeProvider } from 'styled-components'
import { theme } from '@/styles/theme'

import WelcomePage from '@/pages/WelcomePage'

const renderWithProviders = (component: React.ReactElement) => {
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  })

  return render(
    <QueryClientProvider client={queryClient}>
      <ThemeProvider theme={theme}>
        <BrowserRouter>
          {component}
        </BrowserRouter>
      </ThemeProvider>
    </QueryClientProvider>
  )
}

describe('WelcomePage', () => {
  it('renders welcome page with form', () => {
    renderWithProviders(<WelcomePage />)
    
    expect(screen.getByText('Welcome')).toBeInTheDocument()
    expect(screen.getByLabelText(/first input/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/second input/i)).toBeInTheDocument()
    expect(screen.getByText('Continue')).toBeInTheDocument()
    expect(screen.getByText('Cancel')).toBeInTheDocument()
  })

  it('validates form inputs', () => {
    renderWithProviders(<WelcomePage />)
    
    const firstInput = screen.getByLabelText(/first input/i)
    const secondInput = screen.getByLabelText(/second input/i)
    
    expect(firstInput).toHaveAttribute('maxLength', '4')
    expect(secondInput).toHaveAttribute('maxLength', '11')
  })
})
