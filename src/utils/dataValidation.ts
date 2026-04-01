import { ZodError } from "zod";
import { SuperFundSchema, type SuperFund } from "@/schemas/superFund.schema";

/**
 * Custom error class for data validation failures
 */
export class DataValidationError extends Error {
  constructor(
    message: string,
    public readonly validationErrors: ZodError["errors"]
  ) {
    super(message);
    this.name = "DataValidationError";
  }
}

/**
 * Validates a single SuperFund data object
 *
 * @param data - Unknown data to validate
 * @returns Validated and typed SuperFund object
 * @throws {DataValidationError} When validation fails with descriptive message
 *
 * @example
 * ```typescript
 * const fundData = { id: "1", fundName: "Super Co", ... };
 * const validFund = validateSuperFund(fundData);
 * // validFund is now typed as SuperFund
 * ```
 */
export function validateSuperFund(data: unknown): SuperFund {
  try {
    return SuperFundSchema.parse(data);
  } catch (error) {
    if (error instanceof ZodError) {
      const errorDetails = error.errors
        .map((e) => `  - ${e.path.join(".")}: ${e.message}`)
        .join("\n");

      throw new DataValidationError(
        `SuperFund validation failed:\n${errorDetails}`,
        error.errors
      );
    }
    throw error;
  }
}

/**
 * Validates an array of SuperFund data objects
 *
 * Skips invalid items and logs warnings for each skipped item.
 * Returns only the valid SuperFund objects.
 *
 * @param data - Array of unknown data objects to validate
 * @returns Array of validated SuperFund objects (invalid items skipped)
 *
 * @example
 * ```typescript
 * const fundsData = [
 *   { id: "1", fundName: "Valid Fund", ... },
 *   { id: "2", fundName: "Missing fields", ... },
 * ];
 * const validFunds = validateSuperFundsArray(fundsData);
 * // validFunds contains only successfully validated funds
 * ```
 */
export function validateSuperFundsArray(data: unknown[]): SuperFund[] {
  const validFunds: SuperFund[] = [];

  data.forEach((item, index) => {
    try {
      const validatedFund = SuperFundSchema.parse(item);
      validFunds.push(validatedFund);
    } catch (error) {
      if (error instanceof ZodError) {
        const errorDetails = error.errors
          .map((e) => `${e.path.join(".")}: ${e.message}`)
          .join(", ");

        console.warn(
          `[DataValidation] Skipping invalid fund at index ${index}: ${errorDetails}`
        );
      } else {
        console.warn(
          `[DataValidation] Skipping invalid fund at index ${index}: Unknown error`,
          error
        );
      }
    }
  });

  return validFunds;
}