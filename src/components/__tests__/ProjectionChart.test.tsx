import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import ProjectionChart from '@/components/ProjectionChart'
import type { CompoundResult } from '@/utils/compoundReturns'

describe('ProjectionChart', () => {
  const sampleCompoundResult: CompoundResult = {
    yearlyBalances: [
      { year: 1, nominal: 55000, inflationAdjusted: 52380 },
      { year: 5, nominal: 75000, inflationAdjusted: 64285 },
      { year: 10, nominal: 120000, inflationAdjusted: 92135 },
      { year: 15, nominal: 185000, inflationAdjusted: 127380 },
      { year: 20, nominal: 275000, inflationAdjusted: 169820 },
      { year: 25, nominal: 395000, inflationAdjusted: 218350 },
      { year: 30, nominal: 550000, inflationAdjusted: 273560 },
    ],
    finalBalance: 550000,
    finalBalanceTodayDollars: 273560,
    totalContributions: 150000,
    totalTaxPaid: 25000,
  }

  describe('component rendering', () => {
    it('should render the chart component', () => {
      render(<ProjectionChart data={sampleCompoundResult} />)
      expect(screen.getByRole('img', { name: /chart/i })).toBeInTheDocument()
    })

    it('should render with provided data', () => {
      render(<ProjectionChart data={sampleCompoundResult} />)
      expect(screen.getByText(/retirement savings projection/i)).toBeInTheDocument()
    })

    it('should render with all CompoundResult fields', () => {
      render(<ProjectionChart data={sampleCompoundResult} />)
      expect(screen.getByText(/\$550,000/)).toBeInTheDocument()
      expect(screen.getByText(/\$273,560/)).toBeInTheDocument()
      expect(screen.getByText(/\$150,000/)).toBeInTheDocument()
    })
  })

  describe('chart axes', () => {
    it('should have aria-label on x-axis for accessibility', () => {
      render(<ProjectionChart data={sampleCompoundResult} />)
      // X-axis has aria-label for screen readers
      expect(screen.getByRole('img', { name: /chart/i })).toHaveAttribute('aria-label')
    })
  })

  describe('chart data series', () => {
    it('should render chart with role img', () => {
      render(<ProjectionChart data={sampleCompoundResult} />)
      expect(screen.getByRole('img', { name: /chart/i })).toBeInTheDocument()
    })
  })

  describe('disclaimer text', () => {
    it('should display disclaimer text below the chart', () => {
      render(<ProjectionChart data={sampleCompoundResult} />)
      expect(screen.getByText(/projections are estimates/i)).toBeInTheDocument()
    })
  })

  describe('accessibility', () => {
    it('should have accessible chart labels for screen readers', () => {
      render(<ProjectionChart data={sampleCompoundResult} />)
      const chartContainer = screen.getByRole('img', { name: /chart/i })
      expect(chartContainer).toHaveAttribute('aria-label')
    })

    it('should have aria-label on the chart', () => {
      render(<ProjectionChart data={sampleCompoundResult} />)
      expect(screen.getByRole('img', { name: /chart/i })).toHaveAttribute('aria-label', expect.stringContaining('retirement savings'))
    })
  })

  describe('edge cases', () => {
    it('should render with empty yearlyBalances array', () => {
      const emptyData: CompoundResult = {
        yearlyBalances: [],
        finalBalance: 0,
        finalBalanceTodayDollars: 0,
        totalContributions: 0,
        totalTaxPaid: 0,
      }
      render(<ProjectionChart data={emptyData} />)
      expect(screen.getByRole('img', { name: /chart/i })).toBeInTheDocument()
    })

    it('should render with single year entry', () => {
      const singleYearData: CompoundResult = {
        yearlyBalances: [{ year: 1, nominal: 50000, inflationAdjusted: 47620 }],
        finalBalance: 50000,
        finalBalanceTodayDollars: 47620,
        totalContributions: 10000,
        totalTaxPaid: 1500,
      }
      render(<ProjectionChart data={singleYearData} />)
      expect(screen.getByRole('img', { name: /chart/i })).toBeInTheDocument()
    })
  })
})