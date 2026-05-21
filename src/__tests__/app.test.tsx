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

describe('App', () => {
  it('should render without crashing', () => {
    render(<App />)
  })

  it('should render the Index page at "/" route', async () => {
    render(<App />)

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: /your trusted.*mate/i })).toBeInTheDocument()
    })
  })
})
