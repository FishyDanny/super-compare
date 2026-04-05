import type { SuperFund } from "@/schemas/superFund.schema";
import { validateSuperFund } from "@/utils/dataValidation";
import australianSuper from "./funds/australian-super.json";
import hostplus from "./funds/hostplus.json";
import restSuper from "./funds/rest-super.json";
import awareSuper from "./funds/aware-super.json";
import unisuper from "./funds/unisuper.json";

/**
 * Loads and validates all super fund data from JSON files.
 *
 * Validates each fund using the SuperFundSchema. Invalid funds are
 * skipped with a warning logged to console.
 *
 * @returns Array of validated SuperFund objects
 *
 * @example
 * ```typescript
 * const funds = loadFunds();
 * console.log(funds.length); // 5 (if all valid)
 * ```
 */
export function loadFunds(): SuperFund[] {
  const fundData = [
    australianSuper,
    hostplus,
    restSuper,
    awareSuper,
    unisuper,
  ];

  const validFunds: SuperFund[] = [];

  fundData.forEach((fund) => {
    try {
      const validatedFund = validateSuperFund(fund);
      validFunds.push(validatedFund);
    } catch (error) {
      console.warn(
        `[DataLoader] Skipping invalid fund:`,
        error instanceof Error ? error.message : "Unknown error"
      );
    }
  });

  return validFunds;
}

/**
 * Retrieves a super fund by its unique identifier.
 *
 * @param id - The fund's unique identifier
 * @returns The matching SuperFund if found, undefined otherwise
 *
 * @example
 * ```typescript
 * const fund = getFundById("australian-super");
 * if (fund) {
 *   console.log(fund.fundName); // "AustralianSuper"
 * }
 * ```
 */
export function getFundById(id: string): SuperFund | undefined {
  const funds = loadFunds();
  return funds.find((fund) => fund.id === id);
}

/**
 * Searches super funds by fund name (case-insensitive).
 *
 * @param query - The search string to match against fund names
 * @returns Array of matching SuperFund objects
 *
 * @example
 * ```typescript
 * const results = searchFunds("super");
 * // Returns funds with "Super" in their name (case-insensitive)
 * ```
 */
export function searchFunds(query: string): SuperFund[] {
  const funds = loadFunds();
  const normalizedQuery = query.toLowerCase().trim();

  return funds.filter((fund) =>
    fund.fundName.toLowerCase().includes(normalizedQuery)
  );
}