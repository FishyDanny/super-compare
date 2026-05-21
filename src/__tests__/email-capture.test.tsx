import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { render, screen, waitFor, fireEvent } from '@testing-library/react'
import { EmailCapture } from '@/components/EmailCapture'

describe('EmailCapture', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.stubEnv('VITE_MAILCHIMP_URL', undefined)
    vi.stubEnv('VITE_MAILCHIMP_U', undefined)
    vi.stubEnv('VITE_MAILCHIMP_ID', undefined)
    globalThis.fetch = vi.fn().mockResolvedValue({ ok: true })
  })

  afterEach(() => {
    vi.unstubAllEnvs()
  })

  it('should render email input and submit button', () => {
    render(<EmailCapture />)
    expect(screen.getByPlaceholderText(/enter your email/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /subscribe/i })).toBeInTheDocument()
  })

  it('should display privacy text', () => {
    render(<EmailCapture />)
    expect(screen.getByText(/We respect your privacy/i)).toBeInTheDocument()
    expect(screen.getByText(/Unsubscribe anytime/i)).toBeInTheDocument()
  })

  it('should show error for empty email on submit', async () => {
    render(<EmailCapture />)
    fireEvent.click(screen.getByRole('button', { name: /subscribe/i }))
    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument()
    })
  })

  it('should show error for invalid email format', async () => {
    render(<EmailCapture />)
    const input = screen.getByPlaceholderText(/enter your email/i)
    fireEvent.change(input, { target: { value: 'notanemail' } })
    fireEvent.click(screen.getByRole('button', { name: /subscribe/i }))
    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument()
    })
  })

  it('should clear error when user starts typing again', async () => {
    render(<EmailCapture />)
    fireEvent.click(screen.getByRole('button', { name: /subscribe/i }))
    await waitFor(() => {
      expect(screen.getByText(/valid email/i)).toBeInTheDocument()
    })
    const input = screen.getByPlaceholderText(/enter your email/i)
    fireEvent.change(input, { target: { value: 'a' } })
    expect(screen.queryByText(/valid email/i)).not.toBeInTheDocument()
  })

  it('should submit valid email and show success state', async () => {
    render(<EmailCapture />)
    const input = screen.getByPlaceholderText(/enter your email/i)
    fireEvent.change(input, { target: { value: 'test@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /subscribe/i }))

    await waitFor(() => {
      expect(screen.getByText(/thanks for subscribing/i)).toBeInTheDocument()
    })
  })

  it('should not render form elements after successful submission', async () => {
    render(<EmailCapture />)
    const input = screen.getByPlaceholderText(/enter your email/i)
    fireEvent.change(input, { target: { value: 'test@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /subscribe/i }))

    await waitFor(() => {
      expect(screen.getByText(/thanks for subscribing/i)).toBeInTheDocument()
    })
    expect(screen.queryByPlaceholderText(/enter your email/i)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /subscribe/i })).not.toBeInTheDocument()
  })

  it('should POST to Mailchimp URL when env vars are set', async () => {
    const mockFetch = vi.fn().mockResolvedValue({ ok: true })
    globalThis.fetch = mockFetch

    vi.stubEnv(
      'VITE_MAILCHIMP_URL',
      'https://example.list-manage.com/subscribe/post?u=abc&id=123',
    )

    render(<EmailCapture />)
    const input = screen.getByPlaceholderText(/enter your email/i)
    fireEvent.change(input, { target: { value: 'test@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /subscribe/i }))

    await waitFor(() => {
      expect(mockFetch).toHaveBeenCalledTimes(1)
      const [url, options] = mockFetch.mock.calls[0] as [string, RequestInit]
      expect(url).toContain('list-manage.com/subscribe/post')
      expect(options.method).toBe('POST')
    })
  })

  it('should not POST when no Mailchimp env vars are set', async () => {
    const mockFetch = vi.fn().mockResolvedValue({ ok: true })
    globalThis.fetch = mockFetch

    render(<EmailCapture />)
    const input = screen.getByPlaceholderText(/enter your email/i)
    fireEvent.change(input, { target: { value: 'test@example.com' } })
    fireEvent.click(screen.getByRole('button', { name: /subscribe/i }))

    await waitFor(() => {
      expect(screen.getByText(/thanks for subscribing/i)).toBeInTheDocument()
    })
    expect(mockFetch).not.toHaveBeenCalled()
  })
})
