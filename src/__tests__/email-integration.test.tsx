import { describe, it, expect, vi } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import App from '@/App'

vi.mock('react', async () => {
  const actual = await vi.importActual('react')
  return {
    ...actual,
    lazy: (factory: () => Promise<{ default: React.ComponentType }>) => {
      let Component: React.ComponentType | null = null
      let error: Error | null = null
      let promise: Promise<void> | null = null

      const LazyComponent = (props: Record<string, unknown>) => {
        if (error) throw error
        if (Component) return <Component {...props} />
        if (!promise) {
          promise = factory().then(
            (module_) => { Component = module_.default },
            (e) => { error = e }
          )
        }
        throw promise
      }

      return LazyComponent
    }
  }
})

import React from 'react'

describe('EmailCapture integration on Index page', () => {
  it('should render EmailCapture on the landing page', async () => {
    render(<App />)

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /stay updated/i })).toBeInTheDocument()
    })

    expect(screen.getByText(/get the latest superannuation insights and comparison updates/i)).toBeInTheDocument()
    expect(screen.getByPlaceholderText(/enter your email/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /subscribe/i })).toBeInTheDocument()
  })
})
