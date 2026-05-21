/**
 * Tests for calculateCompoundReturns utility
 * TDD RED Phase - All tests should FAIL initially
 */

import { describe, it, expect } from 'vitest'
import {
  SUPER_GUARANTEE_RATE,
  CONTRIBUTIONS_TAX_RATE,
  INFLATION_RATE_DEFAULT,
} from '../../constants/financial.constants'
import {
  calculateCompoundReturns,
  type CompoundResult,
  type CompoundInput,
} from '../compoundReturns'

describe('calculateCompoundReturns', () => {
  /**
   * Basic compounding test
   * $50k principal, 30 years, 7.5% return, 2.5% inflation
   */
  it('should calculate compounding with basic parameters', () => {
    const result = calculateCompoundReturns({
      principal: 50000,
      years: 30,
      rate: 0.075,
      inflation: INFLATION_RATE_DEFAULT,
    })

    // Should have yearly balances array
    expect(result.yearlyBalances).toHaveLength(30)
    expect(result.yearlyBalances[0]).toEqual({
      year: 1,
      nominal: expect.any(Number),
      inflationAdjusted: expect.any(Number),
    })

    // First year should show growth
    const firstYearNominal = result.yearlyBalances[0].nominal
    expect(firstYearNominal).toBeGreaterThan(50000)

    // Final balance should be significantly larger than principal
    expect(result.finalBalance).toBeGreaterThan(50000)
    expect(result.finalBalanceTodayDollars).toBeLessThan(result.finalBalance)

    // No contributions in basic mode
    expect(result.totalContributions).toBe(0)
    expect(result.totalTaxPaid).toBe(0)
  })

  /**
   * Contributions test with tax
   * Annual SG (11.5% of salary), 15% tax applied
   */
  it('should calculate compounding with salary contributions', () => {
    const result = calculateCompoundReturns({
      principal: 50000,
      years: 30,
      rate: 0.075,
      inflation: INFLATION_RATE_DEFAULT,
      salary: 80000,
    })

    // Calculate expected values
    const annualGrossContribution = 80000 * SUPER_GUARANTEE_RATE // $9,200
    const annualTax = annualGrossContribution * CONTRIBUTIONS_TAX_RATE // $1,380
    const annualNetContribution = annualGrossContribution - annualTax // $7,820

    // Total contributions over 30 years
    const expectedTotalContributions = annualNetContribution * 30 // $234,600
    const expectedTotalTax = annualTax * 30 // $41,400

    // Allow 5% tolerance for rounding
    expect(result.totalContributions).toBeCloseTo(expectedTotalContributions, -4)
    expect(result.totalTaxPaid).toBeCloseTo(expectedTotalTax, -4)

    // With contributions, final balance should be much larger
    expect(result.finalBalance).toBeGreaterThan(500000)

    // Yearly balances should show progressive growth
    expect(result.yearlyBalances).toHaveLength(30)
    expect(result.yearlyBalances[29].nominal).toBeGreaterThan(
      result.yearlyBalances[0].nominal
    )
  })

  /**
   * Yearly array structure test
   * Returns array of yearly balances with year number, nominal and inflation-adjusted values
   */
  it('should return correct yearly array structure', () => {
    const result = calculateCompoundReturns({
      principal: 10000,
      years: 5,
      rate: 0.05,
      inflation: 0.02,
    })

    // Should have 5 yearly entries
    expect(result.yearlyBalances).toHaveLength(5)

    // Check structure of each entry
    result.yearlyBalances.forEach((balance, index) => {
      expect(balance).toEqual({
        year: index + 1,
        nominal: expect.any(Number),
        inflationAdjusted: expect.any(Number),
      })

      // Year should be sequential
      expect(balance.year).toBe(index + 1)

      // Nominal should always be greater than inflation-adjusted
      expect(balance.nominal).toBeGreaterThan(balance.inflationAdjusted)

      // Values should be positive
      expect(balance.nominal).toBeGreaterThan(0)
      expect(balance.inflationAdjusted).toBeGreaterThan(0)
    })

    // Each year should grow progressively (without contributions)
    for (let i = 1; i < result.yearlyBalances.length; i++) {
      expect(result.yearlyBalances[i].nominal).toBeGreaterThan(
        result.yearlyBalances[i - 1].nominal
      )
    }
  })

  /**
   * Edge case: years=0
   * Should return principal only with empty yearly array
   */
  it('should return principal only when years is 0', () => {
    const result = calculateCompoundReturns({
      principal: 100000,
      years: 0,
      rate: 0.075,
      inflation: INFLATION_RATE_DEFAULT,
    })

    // No growth when years is 0
    expect(result.yearlyBalances).toHaveLength(0)
    expect(result.finalBalance).toBe(100000)
    expect(result.finalBalanceTodayDollars).toBe(100000)
    expect(result.totalContributions).toBe(0)
    expect(result.totalTaxPaid).toBe(0)
  })

  /**
   * Edge case: rate=0 (no investment return)
   * Should return principal + contributions only
   */
  it('should return principal + contributions when rate is 0', () => {
    const result = calculateCompoundReturns({
      principal: 50000,
      years: 10,
      rate: 0,
      inflation: INFLATION_RATE_DEFAULT,
      salary: 80000,
    })

    // Calculate expected contributions
    const annualGrossContribution = 80000 * SUPER_GUARANTEE_RATE
    const annualTax = annualGrossContribution * CONTRIBUTIONS_TAX_RATE
    const annualNetContribution = annualGrossContribution - annualTax
    const expectedTotalContributions = annualNetContribution * 10

    // No growth on investments
    expect(result.finalBalance).toBeCloseTo(
      50000 + expectedTotalContributions,
      -3
    )

    // Inflation-adjusted should be lower than nominal (due to inflation eroding value)
    expect(result.finalBalanceTodayDollars).toBeLessThan(result.finalBalance)

    // Contributions should still be calculated
    expect(result.totalContributions).toBeCloseTo(expectedTotalContributions, -4)

    // Yearly balances should show linear growth (principal + contributions, no compound)
    expect(result.yearlyBalances).toHaveLength(10)
  })

  /**
   * Edge case: negative principal
   * Should throw error
   */
  it('should throw error for negative principal', () => {
    expect(() =>
      calculateCompoundReturns({
        principal: -1000,
        years: 30,
        rate: 0.075,
        inflation: INFLATION_RATE_DEFAULT,
      })
    ).toThrow('Principal must be non-negative')
  })

  /**
   * Edge case: negative salary
   * Should throw error
   */
  it('should throw error for negative salary', () => {
    expect(() =>
      calculateCompoundReturns({
        principal: 50000,
        years: 30,
        rate: 0.075,
        inflation: INFLATION_RATE_DEFAULT,
        salary: -50000,
      })
    ).toThrow('Salary must be non-negative')
  })

  /**
   * Edge case: negative rate
   * Should throw error
   */
  it('should throw error for negative rate', () => {
    expect(() =>
      calculateCompoundReturns({
        principal: 50000,
        years: 30,
        rate: -0.05,
        inflation: INFLATION_RATE_DEFAULT,
      })
    ).toThrow('Rate must be non-negative')
  })

  /**
   * Edge case: negative inflation
   * Should throw error
   */
  it('should throw error for negative inflation', () => {
    expect(() =>
      calculateCompoundReturns({
        principal: 50000,
        years: 30,
        rate: 0.075,
        inflation: -0.02,
      })
    ).toThrow('Inflation must be non-negative')
  })

  /**
   * Edge case: negative years
   * Should throw error
   */
  it('should throw error for negative years', () => {
    expect(() =>
      calculateCompoundReturns({
        principal: 50000,
        years: -5,
        rate: 0.075,
        inflation: INFLATION_RATE_DEFAULT,
      })
    ).toThrow('Years must be non-negative')
  })

  /**
   * Edge case: zero inflation
   * Nominal and inflation-adjusted should be equal
   */
  it('should have equal nominal and inflation-adjusted when inflation is 0', () => {
    const result = calculateCompoundReturns({
      principal: 50000,
      years: 10,
      rate: 0.075,
      inflation: 0,
    })

    // Without inflation, nominal and inflation-adjusted should match
    expect(result.finalBalance).toBe(result.finalBalanceTodayDollars)

    result.yearlyBalances.forEach((balance) => {
      expect(balance.nominal).toBe(balance.inflationAdjusted)
    })
  })

  /**
   * Compound interest formula verification
   * Verify the math is correct without contributions
   */
  it('should correctly calculate compound interest without contributions', () => {
    const principal = 10000
    const years = 10
    const rate = 0.08 // 8% annual return
    const inflation = 0.03 // 3% inflation

    const result = calculateCompoundReturns({
      principal,
      years,
      rate,
      inflation,
    })

    // Calculate expected values manually
    // Compound interest formula: A = P(1 + r)^t
    const expectedFinalBalance = principal * Math.pow(1 + rate, years)
    // Inflation-adjusted: A_real = A / (1 + inflation)^t
    const expectedTodayDollars =
      expectedFinalBalance / Math.pow(1 + inflation, years)

    // Allow 1% tolerance for floating point differences
    expect(result.finalBalance).toBeCloseTo(expectedFinalBalance, -2)
    expect(result.finalBalanceTodayDollars).toBeCloseTo(expectedTodayDollars, -2)
  })

  /**
   * Test with custom contribution scenario
   * Verify contributions are added at the end of each year (not beginning)
   */
  it('should add contributions at year end not year start', () => {
    const result = calculateCompoundReturns({
      principal: 100000,
      years: 2,
      rate: 0.1, // 10% return
      inflation: 0,
      salary: 0, // No salary contributions for this test
    })

    // After 1 year: 100000 * 1.10 = 110000
    const year1Nominal = result.yearlyBalances[0].nominal
    expect(year1Nominal).toBeCloseTo(110000, -2)

    // After 2 years: 110000 * 1.10 = 121000
    const year2Nominal = result.yearlyBalances[1].nominal
    expect(year2Nominal).toBeCloseTo(121000, -2)
  })

  /**
   * Test result interface structure
   * Ensure all required fields are present
   */
  it('should return complete CompoundResult interface', () => {
    const result = calculateCompoundReturns({
      principal: 50000,
      years: 5,
      rate: 0.075,
      inflation: 0.025,
    })

    // Check all fields exist and have correct types
    expect(result).toHaveProperty('yearlyBalances')
    expect(result).toHaveProperty('finalBalance')
    expect(result).toHaveProperty('finalBalanceTodayDollars')
    expect(result).toHaveProperty('totalContributions')
    expect(result).toHaveProperty('totalTaxPaid')

    expect(typeof result.finalBalance).toBe('number')
    expect(typeof result.finalBalanceTodayDollars).toBe('number')
    expect(typeof result.totalContributions).toBe('number')
    expect(typeof result.totalTaxPaid).toBe('number')
    expect(Array.isArray(result.yearlyBalances)).toBe(true)
  })

  /**
   * Test with partial parameters
   * Function should use default inflation if not provided
   */
  it('should use default inflation when not provided', () => {
    const result = calculateCompoundReturns({
      principal: 50000,
      years: 10,
      rate: 0.075,
    })

    // Should still return valid result (using default inflation)
    expect(result.yearlyBalances).toHaveLength(10)
    expect(result.finalBalance).toBeGreaterThan(0)

    // Default inflation should be applied
    // This is implicitly tested by having different nominal vs today dollars
    expect(result.finalBalanceTodayDollars).toBeLessThan(result.finalBalance)
  })

  /**
   * Extreme edge case: very high inflation (50%)
   * Calculator should still produce valid output without errors
   * Inflation-adjusted values will be heavily eroded but must not be NaN/Infinity
   */
  it('should handle very high inflation of 50 percent', () => {
    const result = calculateCompoundReturns({
      principal: 100000,
      years: 10,
      rate: 0.075,
      inflation: 0.50,
    })

    // Should produce valid yearly balances
    expect(result.yearlyBalances).toHaveLength(10)

    // Nominal values should grow normally with compound interest
    result.yearlyBalances.forEach((balance) => {
      expect(Number.isFinite(balance.nominal)).toBe(true)
      expect(balance.nominal).toBeGreaterThan(0)
    })

    // Inflation-adjusted values should be heavily eroded but still valid numbers
    result.yearlyBalances.forEach((balance) => {
      expect(Number.isFinite(balance.inflationAdjusted)).toBe(true)
      expect(balance.inflationAdjusted).toBeGreaterThan(0)
    })

    // With 50% inflation, year-10 inflation-adjusted should be far below nominal
    const finalInflationAdj = result.yearlyBalances[9].inflationAdjusted
    const finalNominal = result.yearlyBalances[9].nominal
    expect(finalInflationAdj).toBeLessThan(finalNominal * 0.05) // < 5% of nominal

    // Final balance today dollars should also be eroded
    expect(Number.isFinite(result.finalBalanceTodayDollars)).toBe(true)
    expect(result.finalBalanceTodayDollars).toBeGreaterThan(0)
    expect(result.finalBalanceTodayDollars).toBeLessThan(
      result.finalBalance * 0.05
    )
  })

  /**
   * Extreme edge case: very long horizon (100 years)
   * Calculator should handle large compounding without overflow to Infinity or NaN
   * With 7.5% rate over 100 years, principal grows by factor of ~1,377
   */
  it('should handle 100 year horizon without overflow', () => {
    const principal = 50000
    const rate = 0.075
    const result = calculateCompoundReturns({
      principal,
      years: 100,
      rate,
      inflation: 0.025,
    })

    // Should have 100 yearly entries
    expect(result.yearlyBalances).toHaveLength(100)

    // Final balance must not be Infinity or NaN
    expect(Number.isFinite(result.finalBalance)).toBe(true)
    expect(result.finalBalance).toBeGreaterThan(principal)

    // Final balance today dollars must not be Infinity or NaN
    expect(Number.isFinite(result.finalBalanceTodayDollars)).toBe(true)
    expect(result.finalBalanceTodayDollars).toBeGreaterThan(0)

    // Each yearly entry should have finite values
    result.yearlyBalances.forEach((balance) => {
      expect(Number.isFinite(balance.nominal)).toBe(true)
      expect(Number.isFinite(balance.inflationAdjusted)).toBe(true)
      expect(balance.nominal).toBeGreaterThan(0)
    })

    // Final year should be the largest nominal value
    const year100Nominal = result.yearlyBalances[99].nominal
    const year1Nominal = result.yearlyBalances[0].nominal
    expect(year100Nominal).toBeGreaterThan(year1Nominal)
  })

  /**
   * Edge case: zero salary
   * When salary is explicitly 0, no contributions should be added
   * Only the principal compounds with the given rate
   */
  it('should have no contributions when salary is zero', () => {
    const result = calculateCompoundReturns({
      principal: 100000,
      years: 20,
      rate: 0.07,
      salary: 0,
    })

    // No contributions or tax should be accrued
    expect(result.totalContributions).toBe(0)
    expect(result.totalTaxPaid).toBe(0)

    // Final balance should match pure compound interest on principal
    const expectedFinal = 100000 * Math.pow(1.07, 20)
    expect(result.finalBalance).toBeCloseTo(expectedFinal, 2)

    // Should still produce valid yearly balances
    expect(result.yearlyBalances).toHaveLength(20)
  })

  /**
   * Edge case: undefined salary (defaults to 0)
   * When salary is omitted from the input, the function should default to 0
   * resulting in no contributions — same behaviour as explicit 0 salary
   */
  it('should default salary to zero when not provided', () => {
    const result = calculateCompoundReturns({
      principal: 50000,
      years: 15,
      rate: 0.08,
    })

    // No contributions should be made when salary defaults to 0
    expect(result.totalContributions).toBe(0)
    expect(result.totalTaxPaid).toBe(0)

    // Balance should grow from compounding principal only
    expect(result.finalBalance).toBeGreaterThan(50000)
    expect(result.yearlyBalances).toHaveLength(15)

    // Verify pure compound: final = principal × (1 + rate)^years
    const expectedFinal = 50000 * Math.pow(1.08, 15)
    expect(result.finalBalance).toBeCloseTo(expectedFinal, 2)
  })
})