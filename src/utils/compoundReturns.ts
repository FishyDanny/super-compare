import {
  INFLATION_RATE_DEFAULT,
  SUPER_GUARANTEE_RATE,
  CONTRIBUTIONS_TAX_RATE,
} from '../constants/financial.constants'

export interface CompoundInput {
  principal: number
  years: number
  rate: number
  inflation?: number
  salary?: number
}

export interface YearlyBalance {
  year: number
  nominal: number
  inflationAdjusted: number
}

export interface CompoundResult {
  yearlyBalances: YearlyBalance[]
  finalBalance: number
  finalBalanceTodayDollars: number
  totalContributions: number
  totalTaxPaid: number
}

export function calculateCompoundReturns(input: CompoundInput): CompoundResult {
  const {
    principal,
    years,
    rate,
    inflation = INFLATION_RATE_DEFAULT,
    salary = 0,
  } = input

  if (principal < 0) throw new Error('Principal must be non-negative')
  if (salary < 0) throw new Error('Salary must be non-negative')
  if (rate < 0) throw new Error('Rate must be non-negative')
  if (inflation < 0) throw new Error('Inflation must be non-negative')
  if (years < 0) throw new Error('Years must be non-negative')

  const annualGrossContribution = salary * SUPER_GUARANTEE_RATE
  const annualTax = annualGrossContribution * CONTRIBUTIONS_TAX_RATE
  const annualNetContribution = annualGrossContribution - annualTax

  const yearlyBalances: YearlyBalance[] = []
  let currentBalance = principal
  let totalContributions = 0
  let totalTaxPaid = 0

  for (let year = 1; year <= years; year++) {
    currentBalance = currentBalance * (1 + rate) + annualNetContribution
    totalContributions += annualNetContribution
    totalTaxPaid += annualTax

    yearlyBalances.push({
      year,
      nominal: currentBalance,
      inflationAdjusted: currentBalance / Math.pow(1 + inflation, year),
    })
  }

  const finalBalance = years === 0 ? principal : currentBalance

  return {
    yearlyBalances,
    finalBalance,
    finalBalanceTodayDollars:
      years === 0 ? principal : finalBalance / Math.pow(1 + inflation, years),
    totalContributions,
    totalTaxPaid,
  }
}