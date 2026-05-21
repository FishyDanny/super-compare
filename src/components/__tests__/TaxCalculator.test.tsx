import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import TaxCalculator from '@/components/TaxCalculator'
import { SUPER_GUARANTEE_RATE, CONTRIBUTIONS_TAX_RATE } from '@/constants/financial.constants'

describe('TaxCalculator', () => {
  describe('component rendering', () => {
    it('should render the TaxCalculator heading', () => {
      render(<TaxCalculator />)
      expect(screen.getByRole('heading', { name: /super contributions tax calculator/i })).toBeInTheDocument()
    })

    it('should render salary slider', () => {
      render(<TaxCalculator />)
      expect(screen.getByRole('slider')).toBeInTheDocument()
    })
  })

  describe('default values', () => {
    it('should use defaultSalary prop when provided', () => {
      render(<TaxCalculator defaultSalary={100000} />)
      // The component displays formatted salary
      expect(screen.getByText(/\$100,000/)).toBeInTheDocument()
    })

    it('should default to 80000 when no defaultSalary provided', () => {
      render(<TaxCalculator />)
      expect(screen.getByText(/\$80,000/)).toBeInTheDocument()
    })
  })

  describe('contributions tax calculation', () => {
    it('should calculate 15% contributions tax correctly', () => {
      // With salary=100000 and SUPER_GUARANTEE_RATE=11.5%:
      // gross = 100000 × 0.115 = 11500
      // tax = 11500 × 0.15 = 1725
      render(<TaxCalculator defaultSalary={100000} />)
      expect(screen.getByText(/\$1,725/)).toBeInTheDocument()
    })

    it('should calculate annual gross contributions', () => {
      // gross = salary × SUPER_GUARANTEE_RATE
      // With salary=100000: gross = 100000 × 0.115 = 11500
      render(<TaxCalculator defaultSalary={100000} />)
      expect(screen.getByText(/\$11,500/)).toBeInTheDocument()
    })

    it('should calculate net contribution after tax', () => {
      // net = gross - tax = 11500 - 1725 = 9775
      render(<TaxCalculator defaultSalary={100000} />)
      expect(screen.getByText(/\$9,775/)).toBeInTheDocument()
    })

    it('should use CONTRIBUTIONS_TAX_RATE (15%) for tax calculation', () => {
      render(<TaxCalculator defaultSalary={100000} />)
      // Tax should be 15% of gross: 11500 × 0.15 = 1725
      expect(screen.getByText(/\$1,725/)).toBeInTheDocument()
    })
  })

  describe('calculation display labels', () => {
    it('should display Your Contributions label', () => {
      render(<TaxCalculator />)
      expect(screen.getByText(/your contributions/i)).toBeInTheDocument()
    })

    it('should display Tax Paid label with rate', () => {
      render(<TaxCalculator />)
      expect(screen.getByText(/tax paid \(15%\)/i)).toBeInTheDocument()
    })

    it('should display Net to Super label', () => {
      render(<TaxCalculator />)
      expect(screen.getByText(/net to super/i)).toBeInTheDocument()
    })
  })

  describe('30-year projection', () => {
    it('should display 30-year cumulative impact section', () => {
      render(<TaxCalculator defaultSalary={100000} />)
      expect(screen.getByText(/30-year cumulative impact/i)).toBeInTheDocument()
    })

    it('should display total tax paid over 30 years', () => {
      render(<TaxCalculator defaultSalary={100000} />)
      expect(screen.getByText(/Total Tax Paid/i)).toBeInTheDocument()
      const taxLabel = screen.getByText(/Total Tax Paid/i)
      expect(taxLabel.parentElement.querySelector('p[class*="text-secondary"]')).toHaveTextContent('$51,750')
    })

    it('should display total contributions over 30 years', () => {
      render(<TaxCalculator defaultSalary={100000} />)
      const contribLabel = screen.getByText(/^Total Contributions$/i)
      expect(contribLabel).toBeInTheDocument()
    })
  })
})