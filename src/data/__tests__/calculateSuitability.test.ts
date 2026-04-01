import { describe, it, expect } from 'vitest';
import { calculateSuitability, SuperFund, UserProfile } from '../superFunds';

describe('calculateSuitability', () => {
  const baseFund: SuperFund = {
    id: 'test-1',
    fundName: 'Test Fund',
    productName: 'Test Product',
    logo: '🏦',
    fees: { admin: 100, investment: 0.5, total: 1.0 },
    returns: { oneYear: 8.0, threeYear: 7.5, fiveYear: 8.0 },
    riskProfile: 'Balanced',
    minBalance: 0,
    features: [],
  };

  const baseProfile: UserProfile = {
    age: 35,
    currentBalance: 50000,
    riskTolerance: 'medium',
    retirementAge: 67,
    ethicalInvesting: false,
    insuranceNeeded: false,
  };

  describe('baseline scoring', () => {
    it('should return a score between 0-100', () => {
      const score = calculateSuitability(baseFund, baseProfile);
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    });

    it('should give maximum baseline score for perfect match', () => {
      const perfectFund: SuperFund = {
        ...baseFund,
        fees: { admin: 50, investment: 0.4, total: 0.85 },
        returns: { oneYear: 9.0, threeYear: 8.5, fiveYear: 9.0 },
        riskProfile: 'Balanced',
        minBalance: 0,
      };
      
      const score = calculateSuitability(perfectFund, baseProfile);
      expect(score).toBe(100); // 40 (risk) + 30 (fees) + 20 (returns) + 10 (min balance) = 100
    });
  });

  describe('ESG rating bonus', () => {
    it('should add bonus when ethicalInvesting is true and fund has ESG rating', () => {
      const ethicalProfile: UserProfile = {
        ...baseProfile,
        ethicalInvesting: true,
      };

      const fundWithESG: SuperFund = {
        ...baseFund,
        esgRating: 80,
      };

      const scoreWithoutESG = calculateSuitability(baseFund, ethicalProfile);
      const scoreWithESG = calculateSuitability(fundWithESG, ethicalProfile);
      
      // ESG rating 80/100 should add approximately 12 points (80/100 * 15)
      expect(scoreWithESG).toBeGreaterThan(scoreWithoutESG);
      const esgBonus = scoreWithESG - scoreWithoutESG;
      expect(esgBonus).toBe(12);
    });

    it('should give maximum ESG bonus of 15 points for 100 ESG rating', () => {
      const ethicalProfile: UserProfile = {
        ...baseProfile,
        ethicalInvesting: true,
      };

      const fundWithPerfectESG: SuperFund = {
        ...baseFund,
        esgRating: 100,
      };

      const scoreWithoutESG = calculateSuitability(baseFund, ethicalProfile);
      const scoreWithESG = calculateSuitability(fundWithPerfectESG, ethicalProfile);
      
      const esgBonus = scoreWithESG - scoreWithoutESG;
      expect(esgBonus).toBe(15);
    });

    it('should give no ESG bonus when ethicalInvesting is false', () => {
      const fundWithESG: SuperFund = {
        ...baseFund,
        esgRating: 100,
      };

      const scoreWithoutESG = calculateSuitability(baseFund, baseProfile);
      const scoreWithESG = calculateSuitability(fundWithESG, baseProfile);
      
      expect(scoreWithESG).toBe(scoreWithoutESG);
    });

    it('should give no ESG bonus when fund has no ESG rating', () => {
      const ethicalProfile: UserProfile = {
        ...baseProfile,
        ethicalInvesting: true,
      };

      const score = calculateSuitability(baseFund, ethicalProfile);
      // Baseline: 40 (risk) + 20 (fees 1.0 < 1.1) + 10 (returns 8.0 > 7.5) + 10 (min balance) = 80
      expect(score).toBe(80);
    });

    it('should cap total score at 100 even with high ESG rating', () => {
      const ethicalProfile: UserProfile = {
        ...baseProfile,
        ethicalInvesting: true,
      };

      const perfectFundWithESG: SuperFund = {
        ...baseFund,
        fees: { admin: 50, investment: 0.4, total: 0.85 },
        returns: { oneYear: 9.0, threeYear: 8.5, fiveYear: 9.0 },
        riskProfile: 'Balanced',
        esgRating: 100,
      };

      const score = calculateSuitability(perfectFundWithESG, ethicalProfile);
      expect(score).toBe(100); // Capped at 100
    });
  });

  describe('insurance bonus', () => {
    it('should add bonus when insuranceNeeded is true and fund has full insurance coverage', () => {
      const insuranceProfile: UserProfile = {
        ...baseProfile,
        insuranceNeeded: true,
      };

      const fundWithFullInsurance: SuperFund = {
        ...baseFund,
        insuranceDetails: {
          deathCover: 200000,
          tpdCover: 200000,
          incomeProtection: 10000,
          premium: 50,
        },
      };

      const scoreWithoutInsurance = calculateSuitability(baseFund, insuranceProfile);
      const scoreWithInsurance = calculateSuitability(fundWithFullInsurance, insuranceProfile);
      
      expect(scoreWithInsurance).toBeGreaterThan(scoreWithoutInsurance);
      const insuranceBonus = scoreWithInsurance - scoreWithoutInsurance;
      expect(insuranceBonus).toBe(10); // Full coverage bonus
    });

    it('should add partial bonus for partial insurance coverage', () => {
      const insuranceProfile: UserProfile = {
        ...baseProfile,
        insuranceNeeded: true,
      };

      const fundWithPartialInsurance: SuperFund = {
        ...baseFund,
        insuranceDetails: {
          deathCover: 200000,
          tpdCover: 200000,
          premium: 40,
        },
      };

      const scoreWithoutInsurance = calculateSuitability(baseFund, insuranceProfile);
      const scoreWithInsurance = calculateSuitability(fundWithPartialInsurance, insuranceProfile);
      
      const insuranceBonus = scoreWithInsurance - scoreWithoutInsurance;
      expect(insuranceBonus).toBe(7); // Partial coverage bonus
    });

    it('should add minimum bonus for basic insurance availability', () => {
      const insuranceProfile: UserProfile = {
        ...baseProfile,
        insuranceNeeded: true,
      };

      const fundWithBasicInsurance: SuperFund = {
        ...baseFund,
        insuranceDetails: {
          incomeProtection: 5000,
        },
      };

      const scoreWithoutInsurance = calculateSuitability(baseFund, insuranceProfile);
      const scoreWithInsurance = calculateSuitability(fundWithBasicInsurance, insuranceProfile);
      
      const insuranceBonus = scoreWithInsurance - scoreWithoutInsurance;
      expect(insuranceBonus).toBe(5); // Basic insurance bonus
    });

    it('should give no insurance bonus when insuranceNeeded is false', () => {
      const fundWithInsurance: SuperFund = {
        ...baseFund,
        insuranceDetails: {
          deathCover: 200000,
          tpdCover: 200000,
          incomeProtection: 10000,
        },
      };

      const scoreWithoutInsurance = calculateSuitability(baseFund, baseProfile);
      const scoreWithInsurance = calculateSuitability(fundWithInsurance, baseProfile);
      
      expect(scoreWithInsurance).toBe(scoreWithoutInsurance);
    });

    it('should cap total score at 100 even with insurance bonus', () => {
      const insuranceProfile: UserProfile = {
        ...baseProfile,
        insuranceNeeded: true,
      };

      const perfectFundWithInsurance: SuperFund = {
        ...baseFund,
        fees: { admin: 50, investment: 0.4, total: 0.85 },
        returns: { oneYear: 9.0, threeYear: 8.5, fiveYear: 9.0 },
        riskProfile: 'Balanced',
        minBalance: 0,
        insuranceDetails: {
          deathCover: 200000,
          tpdCover: 200000,
          incomeProtection: 10000,
        },
      };

      const score = calculateSuitability(perfectFundWithInsurance, insuranceProfile);
      expect(score).toBe(100); // Capped at 100
    });
  });

  describe('tiered fees', () => {
    it('should use appropriate fee tier based on user balance', () => {
      const fundWithTieredFees: SuperFund = {
        ...baseFund,
        fees: undefined,
        tieredFees: [
          { tier: 'Low', minBalance: 0, maxBalance: 25000, adminFee: 52, investmentFee: 0.5, totalFee: 0.95 },
          { tier: 'Medium', minBalance: 25000, maxBalance: 100000, adminFee: 104, investmentFee: 0.6, totalFee: 1.05 },
          { tier: 'High', minBalance: 100000, adminFee: 156, investmentFee: 0.7, totalFee: 1.15 },
        ],
      };

      const lowBalanceProfile: UserProfile = {
        ...baseProfile,
        currentBalance: 15000, // Falls in Low tier
      };

      const highBalanceProfile: UserProfile = {
        ...baseProfile,
        currentBalance: 150000, // Falls in High tier
      };

      const lowBalanceScore = calculateSuitability(fundWithTieredFees, lowBalanceProfile);
      const highBalanceScore = calculateSuitability(fundWithTieredFees, highBalanceProfile);
      
      // Lower fees should result in higher score
      expect(lowBalanceScore).toBeGreaterThan(highBalanceScore);
    });

    it('should use first tier when balance falls below all tiers', () => {
      const fundWithTieredFees: SuperFund = {
        ...baseFund,
        fees: undefined,
        tieredFees: [
          { tier: 'Standard', minBalance: 5000, adminFee: 100, investmentFee: 0.6, totalFee: 1.1 },
        ],
      };

      const lowBalanceProfile: UserProfile = {
        ...baseProfile,
        currentBalance: 1000, // Below minimum tier
      };

      const score = calculateSuitability(fundWithTieredFees, lowBalanceProfile);
      expect(score).toBeGreaterThanOrEqual(0);
      expect(score).toBeLessThanOrEqual(100);
    });
  });

  describe('combined ESG and insurance bonuses', () => {
    it('should apply both bonuses when both preferences are enabled (up to cap of 100)', () => {
      const fullPreferenceProfile: UserProfile = {
        ...baseProfile,
        ethicalInvesting: true,
        insuranceNeeded: true,
      };

      const comprehensiveFund: SuperFund = {
        ...baseFund,
        esgRating: 50, // Lower ESG to avoid hitting 100 cap
        insuranceDetails: {
          deathCover: 200000,
          tpdCover: 200000,
          incomeProtection: 10000,
        },
      };

      const baseScore = 40 + 20 + 10 + 10; // 80
      const expectedESGBonus = 8; // 50/100 * 15 = 7.5 ≈ 8 (rounded)
      const expectedInsuranceBonus = 10;
      
      const expectedTotal = baseScore + expectedESGBonus + expectedInsuranceBonus; // 98
      const score = calculateSuitability(comprehensiveFund, fullPreferenceProfile);
      expect(score).toBe(expectedTotal);
    });

    it('should cap total score at 100 even when bonuses would exceed it', () => {
      const fullPreferenceProfile: UserProfile = {
        ...baseProfile,
        ethicalInvesting: true,
        insuranceNeeded: true,
      };

      const perfectFund: SuperFund = {
        ...baseFund,
        fees: { admin: 50, investment: 0.4, total: 0.85 }, // Best fees → 30 pts
        returns: { oneYear: 9.0, threeYear: 8.5, fiveYear: 9.0 }, // Best returns → 20 pts
        riskProfile: 'Balanced', // Perfect match → 40 pts
        minBalance: 0, // Met → 10 pts
        esgRating: 100, // → 15 bonus pts
        insuranceDetails: {
          deathCover: 200000,
          tpdCover: 200000,
          incomeProtection: 10000,
        }, // → 10 bonus pts
      };
        // Total would be 100 + 15 + 10 = 125, but capped at 100
      
      const score = calculateSuitability(perfectFund, fullPreferenceProfile);
      expect(score).toBe(100);
    });
  });
});