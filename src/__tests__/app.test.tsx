import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import App from '@/App'

describe('App', () => {
  it('should render without crashing', () => {
    render(<App />)
  })

  it('should render the Index page at "/" route', () => {
    render(<App />)

    expect(screen.getByRole('heading', { name: /your trusted.*mate/i })).toBeInTheDocument()
  })
})