/**
 * Accuracy tests for calculateCompoundReturns utility
 * Verifies calculator matches manual calculations using compound interest formulas
 *
 * Formulas used for manual verification:
 * - Principal growth: P × (1 + r)^n
 * - With contributions (end of year): Sum over years of [contribution × (1 + r)^(years_remaining)]
 * - Net contribution: salary × 11.5% × (1 - 15%) = salary × 0.09775
 * - Inflation-adjusted: final / (1 + inflation)^n
 */

import {
  SUPER_GUARANTEE_RATE,
  CONTRIBUTIONS_TAX_RATE,
} from '../../constants/financial.constants'
import { calculateCompoundReturns } from '../compoundReturns'

describe('calculateCompoundReturns accuracy', () => {
  /**
   * Manual calculation: $50k principal, 30 years, 7.5% rate, 2.5% inflation
   * No contributions - pure compound interest on principal
   *
   * Formula: finalBalance = principal × (1 + rate)^years
   * Year 1: 50000 × 1.075 = 53750
   * Year 2: 53750 × 1.075 = 57781.25
   * ...
   * Year 30: 50000 × (1.075)^30
   */
  describe('principal only (no contributions)', () => {
    it('should match manual calculation for 30 year compound', () => {
      const principal = 50000
      const years = 30
      const rate = 0.075
      const inflation = 0.025

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        inflation,
      })

      // Manual calculation: principal × (1 + rate)^years
      const expectedFinalBalance = principal * Math.pow(1 + rate, years)
      // Tolerance: $0.01 for cents accuracy
      expect(result.finalBalance).toBeCloseTo(expectedFinalBalance, 2)

      // Inflation-adjusted: final / (1 + inflation)^years
      const expectedTodayDollars = expectedFinalBalance / Math.pow(1 + inflation, years)
      expect(result.finalBalanceTodayDollars).toBeCloseTo(expectedTodayDollars, 2)

      // No contributions
      expect(result.totalContributions).toBe(0)
      expect(result.totalTaxPaid).toBe(0)
    })

    it('should match manual calculation for 1 year compound', () => {
      const principal = 100000
      const years = 1
      const rate = 0.08

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        inflation: 0,
      })

      // Manual: 100000 × 1.08 = 108000 (with no inflation)
      expect(result.finalBalance).toBeCloseTo(108000, 2)
      expect(result.finalBalanceTodayDollars).toBeCloseTo(108000, 2)
    })

    it('should match manual calculation for 10 year compound', () => {
      const principal = 25000
      const years = 10
      const rate = 0.065

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
      })

      // Manual: 25000 × (1.065)^10
      const expected = 25000 * Math.pow(1.065, 10)
      expect(result.finalBalance).toBeCloseTo(expected, 2)
    })
  })

  /**
   * Manual calculation with contributions
   * Salary: $80,000, SG: 11.5%, Tax: 15%
   * Net annual contribution: 80000 × 0.115 × (1 - 0.15) = 80000 × 0.09775 = $7,820
   *
   * Year 1: (50000 × 1.075) + 7820
   * Year 2: ((50000 × 1.075) + 7820) × 1.075 + 7820
   */
  describe('with contributions and tax', () => {
    it('should match manual calculation with salary contributions', () => {
      const principal = 50000
      const years = 30
      const rate = 0.075
      const inflation = 0.025
      const salary = 80000

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        inflation,
        salary,
      })

      // Calculate expected values manually
      const annualGrossContribution = salary * SUPER_GUARANTEE_RATE // 80000 × 0.115 = 9200
      const annualTax = annualGrossContribution * CONTRIBUTIONS_TAX_RATE // 9200 × 0.15 = 1380
      const annualNetContribution = annualGrossContribution - annualTax // 9200 - 1380 = 7820

      // Total contributions over 30 years
      const expectedTotalContributions = annualNetContribution * years
      const expectedTotalTax = annualTax * years

      // Verify with $0.01 tolerance
      expect(result.totalContributions).toBeCloseTo(expectedTotalContributions, 2)
      expect(result.totalTaxPaid).toBeCloseTo(expectedTotalTax, 2)

      // Verify final balance - manually calculate compound with contributions
      // Using iterative approach to verify
      let manualBalance = principal
      for (let year = 1; year <= years; year++) {
        manualBalance = manualBalance * (1 + rate) + annualNetContribution
      }
      expect(result.finalBalance).toBeCloseTo(manualBalance, 2)
    })

    it('should correctly calculate tax at 15% on contributions', () => {
      const salary = 100000
      const years = 1
      const rate = 0
      const principal = 0

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        salary,
      })

      // Manual calculation
      const grossContribution = salary * SUPER_GUARANTEE_RATE // 100000 × 0.115 = 11500
      const tax = grossContribution * CONTRIBUTIONS_TAX_RATE // 11500 × 0.15 = 1725
      const netContribution = grossContribution - tax // 11500 - 1725 = 9775

      expect(result.totalTaxPaid).toBeCloseTo(tax, 2)
      expect(result.totalContributions).toBeCloseTo(netContribution, 2)
      expect(result.finalBalance).toBeCloseTo(netContribution, 2)
    })

    it('should match manual calculation for small salary', () => {
      const principal = 10000
      const years = 5
      const rate = 0.07
      const salary = 20000

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        salary,
      })

      const annualGross = salary * SUPER_GUARANTEE_RATE // 20000 × 0.115 = 2300
      const annualTax = annualGross * CONTRIBUTIONS_TAX_RATE // 2300 × 0.15 = 345
      const annualNet = annualGross - annualTax // 2300 - 345 = 1955

      expect(result.totalContributions).toBeCloseTo(annualNet * 5, 2)
      expect(result.totalTaxPaid).toBeCloseTo(annualTax * 5, 2)
    })
  })

  /**
   * Inflation adjustment formula verification
   * Formula: inflationAdjusted = nominal / (1 + inflation)^year
   */
  describe('inflation adjustment formula', () => {
    it('should correctly apply inflation formula year by year', () => {
      const principal = 100000
      const years = 10
      const rate = 0.08
      const inflation = 0.03

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        inflation,
      })

      // Verify each year's inflation adjustment
      result.yearlyBalances.forEach((balance) => {
        const expectedInflationAdjusted = balance.nominal / Math.pow(1 + inflation, balance.year)
        expect(balance.inflationAdjusted).toBeCloseTo(expectedInflationAdjusted, 2)
      })
    })

    it('should match finalBalanceTodayDollars with manual calculation', () => {
      const principal = 50000
      const years = 30
      const rate = 0.075
      const inflation = 0.025

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        inflation,
      })

      // Manual: finalBalance / (1 + inflation)^years
      const expected = result.finalBalance / Math.pow(1 + inflation, years)
      expect(result.finalBalanceTodayDollars).toBeCloseTo(expected, 2)
    })

    it('should have inflationAdjusted = nominal when inflation is 0', () => {
      const result = calculateCompoundReturns({
        principal: 50000,
        years: 20,
        rate: 0.075,
        inflation: 0,
      })

      result.yearlyBalances.forEach((balance) => {
        expect(balance.inflationAdjusted).toBeCloseTo(balance.nominal, 2)
      })
    })
  })

  /**
   * Contribution timing tests - contributions at end of year
   * Year 1: principal × (1 + rate) + contribution (NOT principal + contribution then compound)
   */
  describe('contribution timing (end of year)', () => {
    it('should apply contributions at end of year not start', () => {
      const principal = 100000
      const years = 1
      const rate = 0.10
      const salary = 100000

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        salary,
      })

      // Net contribution: 100000 × 0.115 × (1 - 0.15) = 9775
      const annualNet = 100000 * SUPER_GUARANTEE_RATE * (1 - CONTRIBUTIONS_TAX_RATE)

      // End of year: principal grows first, then contribution added
      // (100000 × 1.10) + 9775 = 117775
      const expected = principal * (1 + rate) + annualNet
      expect(result.finalBalance).toBeCloseTo(expected, 2)
    })

    it('should verify timing across multiple years', () => {
      const principal = 50000
      const years = 3
      const rate = 0.08
      const salary = 60000

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        salary,
      })

      const annualNet = salary * SUPER_GUARANTEE_RATE * (1 - CONTRIBUTIONS_TAX_RATE)

      // Manual calculation year by year
      // Year 1: (50000 × 1.08) + 5898 = 58998
      // Year 2: (58998 × 1.08) + 5898 = 69615.84
      // Year 3: (69615.84 × 1.08) + 5898 = 81113.11
      const year1 = principal * (1 + rate) + annualNet
      const year2 = year1 * (1 + rate) + annualNet
      const year3 = year2 * (1 + rate) + annualNet

      expect(result.yearlyBalances[0].nominal).toBeCloseTo(year1, 2)
      expect(result.yearlyBalances[1].nominal).toBeCloseTo(year2, 2)
      expect(result.yearlyBalances[2].nominal).toBeCloseTo(year3, 2)
      expect(result.finalBalance).toBeCloseTo(year3, 2)
    })
  })

  /**
   * Edge cases: zero years, zero rate, very long horizon
   */
  describe('edge cases with manual verification', () => {
    it('should handle zero years correctly', () => {
      const result = calculateCompoundReturns({
        principal: 100000,
        years: 0,
        rate: 0.075,
        inflation: 0.025,
        salary: 80000,
      })

      expect(result.finalBalance).toBe(100000)
      expect(result.finalBalanceTodayDollars).toBe(100000)
      expect(result.totalContributions).toBe(0)
      expect(result.totalTaxPaid).toBe(0)
      expect(result.yearlyBalances).toHaveLength(0)
    })

    it('should handle zero rate with contributions', () => {
      const principal = 50000
      const years = 10
      const rate = 0
      const salary = 80000

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        salary,
      })

      const annualNet = salary * SUPER_GUARANTEE_RATE * (1 - CONTRIBUTIONS_TAX_RATE)
      const expectedFinal = principal + annualNet * years

      expect(result.finalBalance).toBeCloseTo(expectedFinal, 2)
      expect(result.finalBalanceTodayDollars).toBeLessThan(result.finalBalance) // Inflation reduces value
    })

    it('should handle very long horizon (50 years)', () => {
      const principal = 25000
      const years = 50
      const rate = 0.075

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
      })

      // Manual: principal × (1 + rate)^50
      const expected = principal * Math.pow(1 + rate, 50)
      expect(result.finalBalance).toBeCloseTo(expected, 2)
    })

    it('should handle zero principal with contributions', () => {
      const principal = 0
      const years = 20
      const rate = 0.07
      const salary = 70000

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        salary,
      })

      const annualNet = salary * SUPER_GUARANTEE_RATE * (1 - CONTRIBUTIONS_TAX_RATE)

      // Manual year-by-year calculation
      let manualBalance = 0
      for (let year = 1; year <= years; year++) {
        manualBalance = manualBalance * (1 + rate) + annualNet
      }

      expect(result.finalBalance).toBeCloseTo(manualBalance, 2)
      expect(result.totalContributions).toBeCloseTo(annualNet * years, 2)
    })
  })

  /**
   * Overall accuracy check - verify full scenario
   * $50k principal, 30yr, 7.5% rate, 2.5% inflation, $80k salary
   */
  describe('full scenario verification', () => {
    it('should pass full accuracy check for standard scenario', () => {
      const principal = 50000
      const years = 30
      const rate = 0.075
      const inflation = 0.025
      const salary = 80000

      const result = calculateCompoundReturns({
        principal,
        years,
        rate,
        inflation,
        salary,
      })

      // Calculate expected values
      const annualGross = salary * SUPER_GUARANTEE_RATE // 9200
      const annualTax = annualGross * CONTRIBUTIONS_TAX_RATE // 1380
      const annualNet = annualGross - annualTax // 7820

      // Verify contributions and tax
      expect(result.totalContributions).toBeCloseTo(annualNet * years, 2)
      expect(result.totalTaxPaid).toBeCloseTo(annualTax * years, 2)

      // Verify year-by-year balance manually
      let manualBalance = principal
      for (let year = 1; year <= years; year++) {
        manualBalance = manualBalance * (1 + rate) + annualNet
      }
      expect(result.finalBalance).toBeCloseTo(manualBalance, 2)

      // Verify inflation adjustment formula
      const expectedTodayDollars = manualBalance / Math.pow(1 + inflation, years)
      expect(result.finalBalanceTodayDollars).toBeCloseTo(expectedTodayDollars, 2)

      // Verify each yearly balance inflation adjustment
      result.yearlyBalances.forEach((balance) => {
        const expectedInflAdj = balance.nominal / Math.pow(1 + inflation, balance.year)
        expect(balance.inflationAdjusted).toBeCloseTo(expectedInflAdj, 2)
      })
    })
  })
})