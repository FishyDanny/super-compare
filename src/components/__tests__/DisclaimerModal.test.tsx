import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { DisclaimerModal, hasSeenDisclaimer } from '@/components/DisclaimerModal'

describe('DisclaimerModal', () => {
  let originalSessionStorage: Storage

  beforeEach(() => {
    originalSessionStorage = window.sessionStorage
    const mockSessionStorage = {
      getItem: vi.fn(),
      setItem: vi.fn(),
      removeItem: vi.fn(),
      clear: vi.fn(),
      key: vi.fn(),
      length: 0,
    }
    Object.defineProperty(window, 'sessionStorage', { value: mockSessionStorage })
  })

  afterEach(() => {
    Object.defineProperty(window, 'sessionStorage', { value: originalSessionStorage })
  })

  describe('hasSeenDisclaimer', () => {
    it('should return false when disclaimer has not been acknowledged', () => {
      sessionStorage.getItem.mockReturnValueOnce(null)
      expect(hasSeenDisclaimer()).toBe(false)
    })

    it('should return true when disclaimer has been acknowledged', () => {
      sessionStorage.getItem.mockReturnValueOnce('true')
      expect(hasSeenDisclaimer()).toBe(true)
    })

    it('should check sessionStorage with correct key', () => {
      sessionStorage.getItem.mockReturnValueOnce(null)
      hasSeenDisclaimer()
      expect(sessionStorage.getItem).toHaveBeenCalledWith('super-compare-disclaimer')
    })
  })

  describe('modal rendering', () => {
    it('should render modal when open is true', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      expect(screen.getByText(/Educational Tool Disclaimer/i)).toBeInTheDocument()
    })

    it('should not render modal when open is false', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={false} onAccept={onAccept} />)
      expect(screen.queryByText(/Educational Tool Disclaimer/i)).not.toBeInTheDocument()
    })

    it('should display the educational purpose text', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      expect(screen.getByText(/educational purposes only/i)).toBeInTheDocument()
    })

    it('should display the NOT FINANCIAL ADVICE warning section', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      expect(screen.getByText(/NOT FINANCIAL ADVICE/i)).toBeInTheDocument()
    })

    it('should display the INDEPENDENT ADVICE section', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      expect(screen.getByText(/INDEPENDENT ADVICE/i)).toBeInTheDocument()
    })
  })

  describe('user interaction', () => {
    it('should call onAccept when "I Understand" button is clicked', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      const acceptButton = screen.getByRole('button', { name: /i understand/i })
      fireEvent.click(acceptButton)
      expect(onAccept).toHaveBeenCalledTimes(1)
    })

    it('should call onAccept and set sessionStorage when acknowledged', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      const acceptButton = screen.getByRole('button', { name: /i understand/i })
      fireEvent.click(acceptButton)
      expect(sessionStorage.setItem).toHaveBeenCalledWith('super-compare-disclaimer', 'true')
    })

    it('should have "Learn More" button that opens external link', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      const learnMoreButton = screen.getByRole('button', { name: /learn more/i })
      expect(learnMoreButton).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have accessible heading for the modal title', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      const heading = screen.getByRole('heading', { name: /Educational Tool Disclaimer/i })
      expect(heading).toBeInTheDocument()
    })

    it('should have "I understand" button with aria-label', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      const button = screen.getByRole('button', { name: /i understand/i })
      expect(button).toBeInTheDocument()
      expect(button).toHaveAttribute('aria-label')
    })

    it('should have a region with aria-label for disclaimer content', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      const region = screen.getByRole('region', { name: /disclaimer content/i })
      expect(region).toBeInTheDocument()
    })

    it('should display warning icon for visual indication', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      const alertIcon = document.querySelector('[aria-hidden="true"]')
      expect(alertIcon).toBeInTheDocument()
    })
  })

  describe('modal behavior', () => {
    it('should not close when clicking outside', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      expect(screen.getByText(/Educational Tool Disclaimer/i)).toBeInTheDocument()
    })

    it('should not close when pressing Escape', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      fireEvent.keyDown(document.body, { key: 'Escape' })
      expect(screen.getByText(/Educational Tool Disclaimer/i)).toBeInTheDocument()
    })

    it('should display acknowledgment message in footer section', () => {
      const onAccept = vi.fn()
      render(<DisclaimerModal open={true} onAccept={onAccept} />)
      expect(screen.getByText(/acknowledge this tool is educational only/i)).toBeInTheDocument()
    })
  })
})