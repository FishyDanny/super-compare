import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { ZodError } from "zod";
import {
  validateSuperFund,
  validateSuperFundsArray,
  DataValidationError,
} from "../dataValidation";
import type { SuperFund } from "@/schemas/superFund.schema";

describe("dataValidation", () => {
  const validFundData: SuperFund = {
    id: "fund-001",
    fundName: "Australian Super",
    productName: "Balanced Fund",
    logo: "https://example.com/logo.png",
    abn: "12345678901",
    usi: "12-345-678901",
    fees: {
      admin: 100,
      investment: 50,
      total: 150,
    },
    returns: {
      oneYear: 8.5,
      threeYear: 7.2,
      fiveYear: 9.1,
    },
    riskProfile: "Growth",
    minBalance: 0,
    features: ["Low fees", "ESG investing"],
    lastUpdated: "2024-01-15T00:00:00Z",
  };

  describe("validateSuperFund", () => {
    it("should validate and return a valid SuperFund", () => {
      const result = validateSuperFund(validFundData);

      expect(result).toEqual(validFundData);
      expect(result.fundName).toBe("Australian Super");
    });

    it("should throw DataValidationError for missing required fields", () => {
      const invalidData = {
        id: "fund-002",
        // missing fundName, productName, etc.
      };

      expect(() => validateSuperFund(invalidData)).toThrow(DataValidationError);
    });

    it("should include field names in error message for missing fields", () => {
      const invalidData = {
        id: "fund-002",
      };

      try {
        validateSuperFund(invalidData);
        expect.fail("Should have thrown");
      } catch (error) {
        expect(error).toBeInstanceOf(DataValidationError);
        const validationError = error as DataValidationError;
        expect(validationError.message).toContain("fundName");
        expect(validationError.message).toContain("productName");
        expect(validationError.message).toContain("logo");
      }
    });

    it("should throw DataValidationError for negative fee values", () => {
      const invalidData: unknown = {
        ...validFundData,
        fees: {
          admin: -100,
          investment: 50,
          total: -50,
        },
      };

      expect(() => validateSuperFund(invalidData)).toThrow(DataValidationError);
    });

    it("should include fee validation error in message", () => {
      const invalidData: unknown = {
        ...validFundData,
        fees: {
          admin: -100,
          investment: 50,
          total: 150,
        },
      };

      try {
        validateSuperFund(invalidData);
        expect.fail("Should have thrown");
      } catch (error) {
        expect(error).toBeInstanceOf(DataValidationError);
        const validationError = error as DataValidationError;
        expect(validationError.message).toMatch(/fees\.admin.*greater than or equal to 0/i);
      }
    });

    it("should throw for invalid ABN format (not 11 digits)", () => {
      const invalidData = {
        ...validFundData,
        abn: "12345", // wrong length
      };

      expect(() => validateSuperFund(invalidData)).toThrow(DataValidationError);
    });

    it("should throw for invalid risk profile", () => {
      const invalidData = {
        ...validFundData,
        riskProfile: "Ultra Aggressive", // not in enum
      };

      expect(() => validateSuperFund(invalidData)).toThrow(DataValidationError);
    });

    it("should throw for ESG rating out of range", () => {
      const invalidData = {
        ...validFundData,
        esgRating: 150, // max is 100
      };

      expect(() => validateSuperFund(invalidData)).toThrow(DataValidationError);
    });

    it("should accept tiered fees instead of standard fees", () => {
      const fundWithTieredFees = {
        ...validFundData,
        fees: undefined,
        tieredFees: [
          {
            tier: "Tier 1",
            minBalance: 0,
            maxBalance: 50000,
            adminFee: 100,
            investmentFee: 50,
            totalFee: 150,
          },
        ],
      };

      const result = validateSuperFund(fundWithTieredFees);
      expect(result.tieredFees).toBeDefined();
      expect(result.tieredFees?.length).toBe(1);
    });

    it("should preserve validation errors in error object", () => {
      const invalidData = {
        id: "test",
      };

      try {
        validateSuperFund(invalidData);
        expect.fail("Should have thrown");
      } catch (error) {
        expect(error).toBeInstanceOf(DataValidationError);
        const validationError = error as DataValidationError;
        expect(validationError.validationErrors).toBeDefined();
        expect(Array.isArray(validationError.validationErrors)).toBe(true);
        expect(validationError.validationErrors.length).toBeGreaterThan(0);
      }
    });
  });

  describe("validateSuperFundsArray", () => {
    let consoleWarnSpy: ReturnType<typeof vi.spyOn>;

    beforeEach(() => {
      consoleWarnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    });

    afterEach(() => {
      consoleWarnSpy.mockRestore();
    });

    it("should return all valid funds from mixed array", () => {
      const mixedData: unknown[] = [
        validFundData,
        { id: "invalid" }, // invalid
        {
          ...validFundData,
          id: "fund-002",
          fundName: "Hostplus",
        },
      ];

      const result = validateSuperFundsArray(mixedData);

      expect(result).toHaveLength(2);
      expect(result[0].id).toBe("fund-001");
      expect(result[1].fundName).toBe("Hostplus");
    });

    it("should skip invalid items and log warning", () => {
      const mixedData: unknown[] = [
        validFundData,
        {
          id: "invalid-fund",
          // missing required fields
        },
      ];

      const result = validateSuperFundsArray(mixedData);

      expect(result).toHaveLength(1);
      expect(consoleWarnSpy).toHaveBeenCalledTimes(1);
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        expect.stringContaining("[DataValidation]")
      );
      expect(consoleWarnSpy.mock.calls[0][0]).toContain("index 1");
    });

    it("should return empty array for all invalid data", () => {
      const invalidData: unknown[] = [
        { id: "1" },
        { fundName: "test" },
        { invalidField: "value" },
      ];

      const result = validateSuperFundsArray(invalidData);

      expect(result).toEqual([]);
      expect(consoleWarnSpy).toHaveBeenCalledTimes(3);
    });

    it("should return empty array for empty input", () => {
      const result = validateSuperFundsArray([]);

      expect(result).toEqual([]);
      expect(consoleWarnSpy).not.toHaveBeenCalled();
    });

    it("should handle all valid items without warnings", () => {
      const allValidData: unknown[] = [
        validFundData,
        { ...validFundData, id: "fund-002", fundName: "Hostplus" },
        { ...validFundData, id: "fund-003", fundName: "REST" },
      ];

      const result = validateSuperFundsArray(allValidData);

      expect(result).toHaveLength(3);
      expect(consoleWarnSpy).not.toHaveBeenCalled();
    });

    it("should include validation error details in warning", () => {
      const invalidData: unknown[] = [
        {
          id: "test",
          fundName: 123, // wrong type
        },
      ];

      validateSuperFundsArray(invalidData);

      const warningCall = consoleWarnSpy.mock.calls[0];
      const warningMessage = warningCall[0] as string;

      expect(warningMessage).toContain("index 0");
      // Should contain information about the validation error
      expect(warningMessage.length).toBeGreaterThan(50);
    });

    it("should handle non-ZodError exceptions gracefully", () => {
      const throwingData = {
        get id() {
          throw new Error("Unexpected error");
        },
      };

      const result = validateSuperFundsArray([throwingData]);

      expect(result).toHaveLength(0);
      expect(consoleWarnSpy).toHaveBeenCalledWith(
        expect.stringContaining("Unknown error"),
        expect.any(Error)
      );
    });
  });

  describe("DataValidationError", () => {
    it("should have correct name property", () => {
      const error = new DataValidationError("Test error", []);

      expect(error.name).toBe("DataValidationError");
    });

    it("should preserve message and validation errors", () => {
      const errors = [
        {
          code: "invalid_type" as const,
          expected: "string" as const,
          received: "undefined" as const,
          path: ["fundName"],
          message: "Required",
        },
      ];

      const error = new DataValidationError("Validation failed", errors as ZodError["errors"]);

      expect(error.message).toBe("Validation failed");
      expect(error.validationErrors).toEqual(errors);
    });
  });

  describe("Type inference", () => {
    it("should return correctly typed SuperFund from validateSuperFund", () => {
      const result = validateSuperFund(validFundData);

      // TypeScript compile-time check: these properties should exist
      expect(typeof result.id).toBe("string");
      expect(typeof result.fundName).toBe("string");
      expect(typeof result.returns.oneYear).toBe("number");
      expect(result.riskProfile).toBeOneOf([
        "Conservative",
        "Balanced",
        "Growth",
        "High Growth",
      ]);
    });

    it("should return typed array from validateSuperFundsArray", () => {
      const result = validateSuperFundsArray([validFundData]);

      expect(Array.isArray(result)).toBe(true);
      result.forEach((fund) => {
        // TypeScript compile-time check
        expect(fund.fundName).toBeDefined();
        expect(fund.returns.oneYear).toBeDefined();
      });
    });
  });
});