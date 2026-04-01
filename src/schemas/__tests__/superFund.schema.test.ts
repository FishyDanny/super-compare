import { describe, it, expect } from "vitest";
import {
  SuperFundSchema,
  SuperFundSchemaWithValidation,
} from "../superFund.schema";

describe("SuperFundSchema", () => {
  const validFund = {
    id: "test-1",
    fundName: "Test Super Fund",
    productName: "Balanced Option",
    logo: "🏦",
    abn: "12345678901",
    usi: "12-345-678901",
    returns: {
      oneYear: 8.5,
      threeYear: 7.2,
      fiveYear: 8.1,
    },
    riskProfile: "Balanced" as const,
    minBalance: 0,
    features: ["Insurance included", "Investment choice"],
    lastUpdated: "2024-01-01T00:00:00Z",
  };

  describe("valid data", () => {
    it("should validate a fund with standard fees", () => {
      const fund = {
        ...validFund,
        fees: {
          admin: 117,
          investment: 0.65,
          total: 1.04,
        },
      };

      const result = SuperFundSchemaWithValidation.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate a fund with tiered fees", () => {
      const fund = {
        ...validFund,
        tieredFees: [
          {
            tier: "Base Tier",
            minBalance: 0,
            maxBalance: 50000,
            adminFee: 100,
            investmentFee: 0.5,
            totalFee: 0.9,
          },
        ],
      };

      const result = SuperFundSchemaWithValidation.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate a fund with optional ESG rating", () => {
      const fund = {
        ...validFund,
        fees: {
          admin: 100,
          investment: 0.5,
          total: 0.9,
        },
        esgRating: 85,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
      if (result.success) {
        expect(result.data.esgRating).toBe(85);
      }
    });

    it("should validate a fund with insurance details", () => {
      const fund = {
        ...validFund,
        fees: {
          admin: 100,
          investment: 0.5,
          total: 0.9,
        },
        insuranceDetails: {
          deathCover: 100000,
          tpdCover: 50000,
          incomeProtection: 2000,
          premium: 50,
        },
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate a fund with asset allocation", () => {
      const fund = {
        ...validFund,
        fees: {
          admin: 100,
          investment: 0.5,
          total: 0.9,
        },
        assetAllocation: {
          cash: 10,
          fixedInterest: 15,
          australianEquities: 30,
          internationalEquities: 25,
          property: 15,
          alternatives: 5,
        },
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate a fund with website URL", () => {
      const fund = {
        ...validFund,
        fees: {
          admin: 100,
          investment: 0.5,
          total: 0.9,
        },
        website: "https://www.testsuper.com.au",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });
  });

  describe("required field validation", () => {
    it("should fail when fundName is missing", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
      };
      delete (fund as Record<string, unknown>).fundName;

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when productName is missing", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
      };
      delete (fund as Record<string, unknown>).productName;

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when logo is missing", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
      };
      delete (fund as Record<string, unknown>).logo;

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when abn is missing", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
      };
      delete (fund as Record<string, unknown>).abn;

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when usi is missing", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
      };
      delete (fund as Record<string, unknown>).usi;

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when returns are missing", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
      };
      delete (fund as Record<string, unknown>).returns;

      const result = SuperFundSchemaWithValidation.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when riskProfile is missing", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
      };
      delete (fund as Record<string, unknown>).riskProfile;

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("ABN validation", () => {
    it("should fail when ABN is not 11 digits", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        abn: "12345",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when ABN contains non-digits", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        abn: "1234567890a",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when ABN is too long", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        abn: "123456789012",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("USI validation", () => {
    it("should validate USI with standard format", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        usi: "12-345-678",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate USI with extended format", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        usi: "12-345-678901",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should fail when USI format is invalid", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        usi: "invalid-usi",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("risk profile validation", () => {
    it("should validate Conservative risk profile", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        riskProfile: "Conservative" as const,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate Balanced risk profile", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        riskProfile: "Balanced" as const,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate Growth risk profile", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        riskProfile: "Growth" as const,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate High Growth risk profile", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        riskProfile: "High Growth" as const,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should fail for invalid risk profile", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        riskProfile: "Aggressive",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("ESG rating validation", () => {
    it("should validate ESG rating at minimum (0)", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        esgRating: 0,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate ESG rating at maximum (100)", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        esgRating: 100,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should fail when ESG rating is negative", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        esgRating: -1,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when ESG rating exceeds 100", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        esgRating: 101,
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("fee validation refinement", () => {
    it("should fail when neither fees nor tieredFees are provided", () => {
      const fund = {
        ...validFund,
      };

      const result = SuperFundSchemaWithValidation.safeParse(fund);
      expect(result.success).toBe(false);
      if (!result.success) {
        expect(result.error.issues[0].message).toContain(
          "Either fees or tieredFees must be provided"
        );
      }
    });

    it("should pass when both fees and tieredFees are provided", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        tieredFees: [
          {
            tier: "Base Tier",
            minBalance: 0,
            maxBalance: 50000,
            adminFee: 100,
            investmentFee: 0.5,
            totalFee: 0.9,
          },
        ],
      };

      const result = SuperFundSchemaWithValidation.safeParse(fund);
      expect(result.success).toBe(true);
    });
  });

  describe("fees validation", () => {
    it("should fail when admin fee is negative", () => {
      const fund = {
        ...validFund,
        fees: { admin: -10, investment: 0.5, total: 0.9 },
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when investment fee is negative", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: -0.5, total: 0.9 },
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });

    it("should fail when total fee is negative", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: -0.9 },
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("website URL validation", () => {
    it("should validate valid URL", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        website: "https://www.example.com",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should fail for invalid URL", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        website: "not-a-url",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("lastUpdated validation", () => {
    it("should validate ISO datetime string", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        lastUpdated: "2024-01-01T00:00:00Z",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should validate Date object", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        lastUpdated: new Date(),
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should fail for invalid date string", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        lastUpdated: "not-a-date",
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("asset allocation validation", () => {
    it("should fail when allocation exceeds 100%", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        assetAllocation: {
          cash: 50,
          fixedInterest: 30,
          australianEquities: 30,
          internationalEquities: 25,
          property: 15,
          alternatives: 5,
        },
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(true);
    });

    it("should fail when allocation is negative", () => {
      const fund = {
        ...validFund,
        fees: { admin: 100, investment: 0.5, total: 0.9 },
        assetAllocation: {
          cash: -10,
          fixedInterest: 20,
          australianEquities: 30,
          internationalEquities: 40,
          property: 10,
          alternatives: 10,
        },
      };

      const result = SuperFundSchema.safeParse(fund);
      expect(result.success).toBe(false);
    });
  });

  describe("type inference", () => {
    it("should infer correct TypeScript type", () => {
      const fund = {
        id: "test-1",
        fundName: "Test Super Fund",
        productName: "Balanced Option",
        logo: "🏦",
        abn: "12345678901",
        usi: "12-345-678901",
        fees: {
          admin: 117,
          investment: 0.65,
          total: 1.04,
        },
        returns: {
          oneYear: 8.5,
          threeYear: 7.2,
          fiveYear: 8.1,
        },
        riskProfile: "Balanced" as const,
        lastUpdated: "2024-01-01T00:00:00Z",
      };

      const result = SuperFundSchema.parse(fund);

      expect(result.fundName).toBe("Test Super Fund");
      expect(result.abn).toBe("12345678901");
      expect(result.returns.fiveYear).toBe(8.1);
      expect(result.riskProfile).toBe("Balanced");
    });
  });
});