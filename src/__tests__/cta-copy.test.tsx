import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Index from '@/pages/Index'

const navigateMock = vi.fn()

vi.mock('react-router-dom', async () => {
  const actual = await vi.importActual('react-router-dom')
  return {
    ...actual,
    useNavigate: () => navigateMock,
  }
})

describe('Index CTA Copy', () => {
  beforeEach(() => {
    navigateMock.mockClear()
  })

  it('renders "See How It Works" button text', () => {
    render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    )

    const button = screen.getByRole('button', { name: /see how it works/i })
    expect(button).toBeInTheDocument()
  })

  it('navigates to /how-it-works when "See How It Works" is clicked', () => {
    render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    )

    const button = screen.getByRole('button', { name: /see how it works/i })
    fireEvent.click(button)

    expect(navigateMock).toHaveBeenCalledWith('/how-it-works')
  })

  it('renders "superannuation funds" in a feature description', () => {
    render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    )

    expect(screen.getByText(/superannuation funds/)).toBeInTheDocument()
  })
})
