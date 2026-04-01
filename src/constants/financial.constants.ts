/**
 * Australian Superannuation Financial Constants
 * Rates and limits as of 2024-25 financial year
 * @see https://www.ato.gov.au/rates/super-guarantee/
 */

/**
 * Superannuation Guarantee rate (11.5% as of 2024-25)
 * Employer must contribute this percentage of employee earnings
 */
export const SUPER_GUARANTEE_RATE = 0.115 as const

/**
 * Contributions tax rate (15% on concessional contributions)
 * Applied to pre-tax (concessional) contributions including salary sacrifice
 */
export const CONTRIBUTIONS_TAX_RATE = 0.15 as const

/**
 * Earnings tax rate (15% on super fund earnings)
 * Applied to investment earnings within the super fund
 */
export const EARNINGS_TAX_RATE = 0.15 as const

/**
 * Default inflation rate for projection calculations
 * Based on RBA target band midpoint (2-3%)
 */
export const INFLATION_RATE_DEFAULT = 0.025 as const

/**
 * Concessional contributions cap (2024-25)
 * Maximum pre-tax contributions per year including SG and salary sacrifice
 */
export const CONCESSIONAL_CAP = 30000 as const

/**
 * Division 293 threshold - 30% tax for high earners
 * Additional 15% tax on concessional contributions when income exceeds this threshold
 */
export const DIVISION_293_THRESHOLD = 250000 as const

/**
 * Minimum preservation age (earliest access)
 * Earliest age at which super can be accessed depending on birth year
 */
export const PRESERVATION_AGE_MIN = 55 as const

/**
 * Maximum preservation age (latest access)
 * Latest preservation age based on birth date before July 1960
 */
export const PRESERVATION_AGE_MAX = 60 as const