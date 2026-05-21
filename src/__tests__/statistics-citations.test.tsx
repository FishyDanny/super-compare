import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { BrowserRouter } from 'react-router-dom'
import Index from '@/pages/Index'

describe('Statistics Citations', () => {
  it('renders the ASIC Moneysmart citation below the stats cards', () => {
    render(
      <BrowserRouter>
        <Index />
      </BrowserRouter>
    )

    const citationText = screen.getByText(/ASIC Moneysmart Financial Literacy Survey/i)
    expect(citationText).toBeInTheDocument()

    const citationLink = screen.getByRole('link', {
      name: /ASIC Moneysmart Financial Literacy Survey/i,
    })
    expect(citationLink).toHaveAttribute('href', 'https://moneysmart.gov.au')
  })
})
