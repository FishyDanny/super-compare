import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Logo } from '@/components/Logo'

describe('Logo', () => {
  it('should render without crashing', () => {
    render(<Logo />)
  })

  it('should render an SVG element', () => {
    render(<Logo />)
    const svg = document.querySelector('svg')
    expect(svg).toBeInTheDocument()
  })

  it('should render the wordmark "RetireMate"', () => {
    render(<Logo />)
    expect(screen.getByText('RetireMate')).toBeInTheDocument()
  })

  it('should have aria-label for accessibility', () => {
    render(<Logo />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveAttribute('aria-label', 'RetireMate')
  })

  it('should use theme-aware colour classes instead of hardcoded hex colours', () => {
    render(<Logo />)
    const svg = document.querySelector('svg')
    const html = svg!.innerHTML
    expect(html).not.toMatch(/#\s?[a-fA-F0-9]{3,6}/)
    expect(html).toContain('text-primary')
    expect(html).toContain('text-secondary')
  })

  it('should apply custom className when provided', () => {
    render(<Logo className="h-8" />)
    const svg = document.querySelector('svg')
    expect(svg).toHaveClass('h-8')
  })
})
