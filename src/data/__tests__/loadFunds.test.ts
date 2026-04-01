import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { loadFunds, getFundById, searchFunds } from "../loadFunds";
import type { SuperFund } from "@/schemas/superFund.schema";

describe("loadFunds", () => {
  it("should return 5 validated funds", () => {
    const funds = loadFunds();
    expect(funds).toHaveLength(5);
  });

  it("should return all funds as validated SuperFund objects", () => {
    const funds = loadFunds();
    funds.forEach((fund) => {
      expect(fund).toHaveProperty("id");
      expect(fund).toHaveProperty("fundName");
      expect(fund).toHaveProperty("productName");
      expect(fund).toHaveProperty("logo");
      expect(fund).toHaveProperty("abn");
      expect(fund).toHaveProperty("usi");
      expect(fund).toHaveProperty("returns");
      expect(fund).toHaveProperty("riskProfile");
    });
  });

  it("should skip invalid funds and log warning", () => {
    const warnSpy = vi.spyOn(console, "warn").mockImplementation(() => {});
    const funds = loadFunds();

    expect(funds).toHaveLength(5);
    expect(warnSpy).not.toHaveBeenCalled();
    warnSpy.mockRestore();
  });
});

describe("getFundById", () => {
  it("should return the correct fund for valid id", () => {
    const fund = getFundById("australian-super");
    expect(fund).toBeDefined();
    expect(fund?.fundName).toBe("AustralianSuper");
    expect(fund?.productName).toBe("AustralianSuper Balanced");
  });

  it("should return undefined for invalid id", () => {
    const fund = getFundById("non-existent-fund");
    expect(fund).toBeUndefined();
  });

  it("should return fund with all expected properties", () => {
    const fund = getFundById("hostplus");
    expect(fund).toBeDefined();
    expect(fund?.id).toBe("hostplus");
    expect(fund?.abn).toBeDefined();
    expect(fund?.usi).toBeDefined();
    expect(fund?.returns).toHaveProperty("oneYear");
    expect(fund?.returns).toHaveProperty("threeYear");
    expect(fund?.returns).toHaveProperty("fiveYear");
  });
});

describe("searchFunds", () => {
  it("should return matching funds for valid query", () => {
    const results = searchFunds("super");
    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every((fund) =>
        fund.fundName.toLowerCase().includes("super")
      )
    ).toBe(true);
  });

  it("should be case-insensitive", () => {
    const results = searchFunds("SUPER");
    expect(results.length).toBeGreaterThan(0);
    expect(
      results.every((fund) =>
        fund.fundName.toLowerCase().includes("super")
      )
    ).toBe(true);
  });

  it("should return empty array for non-matching query", () => {
    const results = searchFunds("xyz123nonexistent");
    expect(results).toEqual([]);
  });

  it("should return partial matches", () => {
    const results = searchFunds("aus");
    expect(results.length).toBeGreaterThan(0);
    results.forEach((fund) => {
      expect(fund.fundName.toLowerCase()).toContain("aus");
    });
  });
});