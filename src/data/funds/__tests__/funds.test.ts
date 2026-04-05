import { describe, it, expect } from "vitest";
import { validateSuperFund } from "@/utils/dataValidation";
import australianSuper from "@/data/funds/australian-super.json";
import hostplus from "@/data/funds/hostplus.json";
import restSuper from "@/data/funds/rest-super.json";
import awareSuper from "@/data/funds/aware-super.json";
import unisuper from "@/data/funds/unisuper.json";

const funds = [
  australianSuper,
  hostplus,
  restSuper,
  awareSuper,
  unisuper,
];

describe("Super Fund Data Validation", () => {
  describe("AustralianSuper", () => {
    it("should pass validation", () => {
      const result = validateSuperFund(australianSuper);
      expect(result).toBeDefined();
      expect(result.fundName).toBe("AustralianSuper");
      expect(result.abn).toBe("65714394898");
      expect(result.usi).toBe("65-714-394-898");
    });

    it("should have all required fields", () => {
      const result = validateSuperFund(australianSuper);
      expect(result.id).toBeDefined();
      expect(result.productName).toBeDefined();
      expect(result.logo).toBeDefined();
      expect(result.fees).toBeDefined();
      expect(result.returns).toBeDefined();
      expect(result.riskProfile).toBeDefined();
    });

    it("should have valid fee structure", () => {
      const result = validateSuperFund(australianSuper);
      expect(result.fees?.admin).toBeTypeOf("number");
      expect(result.fees?.investment).toBeTypeOf("number");
      expect(result.fees?.total).toBeTypeOf("number");
    });

    it("should have valid returns", () => {
      const result = validateSuperFund(australianSuper);
      expect(result.returns.oneYear).toBeTypeOf("number");
      expect(result.returns.threeYear).toBeTypeOf("number");
      expect(result.returns.fiveYear).toBeTypeOf("number");
    });
  });

  describe("Hostplus", () => {
    it("should pass validation", () => {
      const result = validateSuperFund(hostplus);
      expect(result).toBeDefined();
      expect(result.fundName).toBe("Hostplus");
      expect(result.abn).toBe("68657495890");
      expect(result.usi).toBe("68-657-495-890");
    });

    it("should have all required fields", () => {
      const result = validateSuperFund(hostplus);
      expect(result.id).toBeDefined();
      expect(result.productName).toBeDefined();
      expect(result.logo).toBeDefined();
      expect(result.fees).toBeDefined();
      expect(result.returns).toBeDefined();
      expect(result.riskProfile).toBeDefined();
    });
  });

  describe("REST Super", () => {
    it("should pass validation", () => {
      const result = validateSuperFund(restSuper);
      expect(result).toBeDefined();
      expect(result.fundName).toBe("REST");
      expect(result.abn).toBe("62653671394");
      expect(result.usi).toBe("62-653-671-394");
    });

    it("should have all required fields", () => {
      const result = validateSuperFund(restSuper);
      expect(result.id).toBeDefined();
      expect(result.productName).toBeDefined();
      expect(result.logo).toBeDefined();
      expect(result.fees).toBeDefined();
      expect(result.returns).toBeDefined();
      expect(result.riskProfile).toBeDefined();
    });
  });

  describe("Aware Super", () => {
    it("should pass validation", () => {
      const result = validateSuperFund(awareSuper);
      expect(result).toBeDefined();
      expect(result.fundName).toBe("Aware Super");
      expect(result.abn).toBe("53226460365");
      expect(result.usi).toBe("53-226-460-365");
    });

    it("should have all required fields", () => {
      const result = validateSuperFund(awareSuper);
      expect(result.id).toBeDefined();
      expect(result.productName).toBeDefined();
      expect(result.logo).toBeDefined();
      expect(result.fees).toBeDefined();
      expect(result.returns).toBeDefined();
      expect(result.riskProfile).toBeDefined();
    });
  });

  describe("UniSuper", () => {
    it("should pass validation", () => {
      const result = validateSuperFund(unisuper);
      expect(result).toBeDefined();
      expect(result.fundName).toBe("UniSuper");
      expect(result.abn).toBe("91385943850");
      expect(result.usi).toBe("91-385-943-850");
    });

    it("should have all required fields", () => {
      const result = validateSuperFund(unisuper);
      expect(result.id).toBeDefined();
      expect(result.productName).toBeDefined();
      expect(result.logo).toBeDefined();
      expect(result.fees).toBeDefined();
      expect(result.returns).toBeDefined();
      expect(result.riskProfile).toBeDefined();
    });
  });

  describe("Funds array export", () => {
    it("should export all 5 funds", () => {
      expect(funds).toHaveLength(5);
    });

    it("should have all valid funds", () => {
      funds.forEach((fund) => {
        const result = validateSuperFund(fund);
        expect(result).toBeDefined();
      });
    });

    it("should have unique IDs", () => {
      const ids = funds.map((f) => f.id);
      const uniqueIds = new Set(ids);
      expect(uniqueIds.size).toBe(5);
    });

    it("should have unique ABNs", () => {
      const abns = funds.map((f) => f.abn);
      const uniqueAbns = new Set(abns);
      expect(uniqueAbns.size).toBe(5);
    });

    it("should have valid ABN format (11 digits)", () => {
      funds.forEach((fund) => {
        expect(fund.abn).toMatch(/^\d{11}$/);
      });
    });

    it("should have valid USI format", () => {
      funds.forEach((fund) => {
        expect(fund.usi).toMatch(/^\d{2}-\d{3}-\d{3}[\d-]{0,5}$/);
      });
    });

    it("should have recent lastUpdated dates", () => {
      const thirtyDaysAgo = new Date();
      thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

      funds.forEach((fund) => {
        const lastUpdated = new Date(fund.lastUpdated);
        expect(lastUpdated.getTime()).toBeGreaterThan(thirtyDaysAgo.getTime());
      });
    });

    it("should have ESG ratings between 0 and 100", () => {
      funds.forEach((fund) => {
        if (fund.esgRating !== undefined) {
          expect(fund.esgRating).toBeGreaterThanOrEqual(0);
          expect(fund.esgRating).toBeLessThanOrEqual(100);
        }
      });
    });

    it("should have valid asset allocation percentages", () => {
      funds.forEach((fund) => {
        if (fund.assetAllocation) {
          const total =
            fund.assetAllocation.cash +
            fund.assetAllocation.fixedInterest +
            fund.assetAllocation.australianEquities +
            fund.assetAllocation.internationalEquities +
            fund.assetAllocation.property +
            fund.assetAllocation.alternatives;
          expect(total).toBe(100);
        }
      });
    });
  });
});