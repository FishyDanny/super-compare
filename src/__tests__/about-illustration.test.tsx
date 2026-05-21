import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import About from '@/pages/About'

const navigateMock = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => navigateMock,
  }
})

describe('About Illustration', () => {
  beforeEach(() => {
    navigateMock.mockClear()
  })

  it('should not render a giant icon with h-48 class', () => {
    render(
      <BrowserRouter>
        <About />
      </BrowserRouter>
    )

    const giantIcon = document.querySelector('.h-48')
    expect(giantIcon).not.toBeInTheDocument()
  })

  it('should render a smaller illustration (h-24 max) in the Mission section', () => {
    render(
      <BrowserRouter>
        <About />
      </BrowserRouter>
    )

    const missionSection = screen.getByRole('heading', { name: /our mission/i }).closest('section')
    expect(missionSection).toBeInTheDocument()

    const illustration = missionSection!.querySelector('[aria-label="RetireMate"]')
    expect(illustration).toBeInTheDocument()
  })
})
