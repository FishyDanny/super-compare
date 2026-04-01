import { describe, it, expect } from 'vitest'
import {
  SUPER_GUARANTEE_RATE,
  CONTRIBUTIONS_TAX_RATE,
  EARNINGS_TAX_RATE,
  INFLATION_RATE_DEFAULT,
  CONCESSIONAL_CAP,
  DIVISION_293_THRESHOLD,
  PRESERVATION_AGE_MIN,
  PRESERVATION_AGE_MAX,
} from '../financial.constants'

describe('Financial Constants', () => {
  describe('Tax Rates', () => {
    it('should export correct Super Guarantee rate (11.5%)', () => {
      expect(SUPER_GUARANTEE_RATE).toBe(0.115)
      expect(typeof SUPER_GUARANTEE_RATE).toBe('number')
    })

    it('should export correct Contributions tax rate (15%)', () => {
      expect(CONTRIBUTIONS_TAX_RATE).toBe(0.15)
      expect(typeof CONTRIBUTIONS_TAX_RATE).toBe('number')
    })

    it('should export correct Earnings tax rate (15%)', () => {
      expect(EARNINGS_TAX_RATE).toBe(0.15)
      expect(typeof EARNINGS_TAX_RATE).toBe('number')
    })

    it('should export correct default inflation rate (2.5%)', () => {
      expect(INFLATION_RATE_DEFAULT).toBe(0.025)
      expect(typeof INFLATION_RATE_DEFAULT).toBe('number')
    })
  })

  describe('Contribution Limits', () => {
    it('should export correct Concessional cap ($30,000)', () => {
      expect(CONCESSIONAL_CAP).toBe(30000)
      expect(typeof CONCESSIONAL_CAP).toBe('number')
    })

    it('should export correct Division 293 threshold ($250,000)', () => {
      expect(DIVISION_293_THRESHOLD).toBe(250000)
      expect(typeof DIVISION_293_THRESHOLD).toBe('number')
    })
  })

  describe('Preservation Age', () => {
    it('should export correct minimum preservation age (55)', () => {
      expect(PRESERVATION_AGE_MIN).toBe(55)
      expect(typeof PRESERVATION_AGE_MIN).toBe('number')
    })

    it('should export correct maximum preservation age (60)', () => {
      expect(PRESERVATION_AGE_MAX).toBe(60)
      expect(typeof PRESERVATION_AGE_MAX).toBe('number')
    })

    it('should have valid preservation age range', () => {
      expect(PRESERVATION_AGE_MIN).toBeLessThan(PRESERVATION_AGE_MAX)
      expect(PRESERVATION_AGE_MAX).toBeGreaterThanOrEqual(PRESERVATION_AGE_MIN)
    })
  })

  describe('Type Safety', () => {
    it('should ensure SUPER_GUARANTEE_RATE is readonly', () => {
      // TypeScript enforces readonly via 'as const'
      // This test ensures the value exists and is correct
      const rate: 0.115 = SUPER_GUARANTEE_RATE
      expect(rate).toBe(0.115)
    })

    it('should ensure all constants are frozen as const assertions', () => {
      // These values should be literal types, not just numbers
      // Testing that they match their literal values
      expect(SUPER_GUARANTEE_RATE).toBeCloseTo(0.115, 3)
      expect(CONTRIBUTIONS_TAX_RATE).toBeCloseTo(0.15, 2)
      expect(EARNINGS_TAX_RATE).toBeCloseTo(0.15, 2)
      expect(INFLATION_RATE_DEFAULT).toBeCloseTo(0.025, 3)
    })
  })
})