import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Navbar } from '@/components/Navbar'

const mockSetTheme = vi.fn()
const mockUseTheme = vi.fn()

vi.mock('next-themes', () => ({
  useTheme: () => mockUseTheme(),
}))

const renderNavbar = () =>
  render(
    <MemoryRouter>
      <Navbar />
    </MemoryRouter>
  )

describe('Theme toggle in Navbar', () => {
  beforeEach(() => {
    mockSetTheme.mockClear()
    mockUseTheme.mockClear()
  })

  it('renders a theme toggle button in desktop nav', () => {
    mockUseTheme.mockReturnValue({ theme: 'light', setTheme: mockSetTheme })
    renderNavbar()

    const toggle = screen.getByRole('button', { name: /toggle dark mode/i })
    expect(toggle).toBeInTheDocument()
  })

  it('switches from light to dark on click', () => {
    mockUseTheme.mockReturnValue({ theme: 'light', setTheme: mockSetTheme })
    renderNavbar()

    const toggle = screen.getByRole('button', { name: /toggle dark mode/i })
    fireEvent.click(toggle)

    expect(mockSetTheme).toHaveBeenCalledTimes(1)
    expect(mockSetTheme).toHaveBeenCalledWith('dark')
  })

  it('switches from dark to light on click', () => {
    mockUseTheme.mockReturnValue({ theme: 'dark', setTheme: mockSetTheme })
    renderNavbar()

    const toggle = screen.getByRole('button', { name: /toggle dark mode/i })
    fireEvent.click(toggle)

    expect(mockSetTheme).toHaveBeenCalledTimes(1)
    expect(mockSetTheme).toHaveBeenCalledWith('light')
  })

  it('renders a theme toggle button inside mobile Sheet menu', () => {
    mockUseTheme.mockReturnValue({ theme: 'light', setTheme: mockSetTheme })
    renderNavbar()

    const mobileMenuButton = screen.getByRole('button', { name: /open navigation menu/i })
    fireEvent.click(mobileMenuButton)

    const toggles = screen.getAllByRole('button', { name: /toggle dark mode/i })
    expect(toggles.length).toBeGreaterThanOrEqual(1)
  })
})
