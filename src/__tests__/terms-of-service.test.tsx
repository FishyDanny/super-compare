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

describe('Terms of Service Page', () => {
  it('should render Terms of Service page at /terms route', async () => {
    window.history.pushState({}, '', '/terms')
    render(<App />)

    await waitFor(() => {
      expect(screen.getByRole('heading', { name: 'Terms of Service' })).toBeInTheDocument()
    })
  })

  it('should display educational disclaimer text', async () => {
    window.history.pushState({}, '', '/terms')
    render(<App />)

    await waitFor(() => {
      const educationalElements = screen.getAllByText(/educational/i)
      expect(educationalElements.length).toBeGreaterThan(0)
    })
  })

  it('should display not financial advice disclaimer', async () => {
    window.history.pushState({}, '', '/terms')
    render(<App />)

    await waitFor(() => {
      const adviceElements = screen.getAllByText(/not financial advice/i)
      expect(adviceElements.length).toBeGreaterThan(0)
    })
  })
})
