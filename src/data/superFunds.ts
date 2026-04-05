/** Tiered fee structure for funds with balance-based fee tiers */
export interface TieredFee {
  tier: string;
  minBalance: number;
  maxBalance?: number;
  adminFee: number;
  investmentFee: number;
  totalFee: number;
}

/** Insurance coverage details for a super fund */
export interface InsuranceDetails {
  deathCover?: number;
  tpdCover?: number;
  incomeProtection?: number;
  premium?: number;
}

/** Asset allocation breakdown as percentages (should sum to 100%) */
export interface AssetAllocation {
  cash: number;
  fixedInterest: number;
  australianEquities: number;
  internationalEquities: number;
  property: number;
  alternatives: number;
}

export interface SuperFund {
  id: string;
  fundName: string;
  productName: string;
  logo: string;
  
  /** 11-digit Australian Business Number */
  abn?: string;
  /** Format: XX-XXX-XXX or XX-XXX-XXXXXX */
  usi?: string;
  
  /** Standard fee structure (mutually exclusive with tieredFees) */
  fees?: {
    admin: number;
    investment: number;
    total: number;
  };
  /** Balance-based fee tiers (mutually exclusive with fees) */
  tieredFees?: TieredFee[];
  
  returns: {
    oneYear: number;
    threeYear: number;
    fiveYear: number;
  };
  
  riskProfile: "Conservative" | "Balanced" | "Growth" | "High Growth";
  minBalance: number;
  features: string[];
  
  /** ESG rating score 0-100 */
  esgRating?: number;
  
  insuranceDetails?: InsuranceDetails;
  assetAllocation?: AssetAllocation;
  website?: string;
  lastUpdated?: Date;
}

export const superFunds: SuperFund[] = [
  {
    id: "1",
    fundName: "AustralianSuper",
    productName: "Balanced",
    logo: "🏦",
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
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["Insurance included", "Investment choice", "Online access"],
  },
  {
    id: "2",
    fundName: "Hostplus",
    productName: "Balanced",
    logo: "🏢",
    fees: {
      admin: 78,
      investment: 0.52,
      total: 0.86,
    },
    returns: {
      oneYear: 9.1,
      threeYear: 7.8,
      fiveYear: 8.4,
    },
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["Low fees", "Strong performance", "Member benefits"],
  },
  {
    id: "3",
    fundName: "REST Super",
    productName: "Core Strategy",
    logo: "💼",
    fees: {
      admin: 52,
      investment: 0.57,
      total: 0.93,
    },
    returns: {
      oneYear: 8.8,
      threeYear: 7.5,
      fiveYear: 8.2,
    },
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["Simple structure", "Good returns", "Mobile app"],
  },
  {
    id: "4",
    fundName: "Aware Super",
    productName: "High Growth",
    logo: "📈",
    fees: {
      admin: 95,
      investment: 0.71,
      total: 1.15,
    },
    returns: {
      oneYear: 10.2,
      threeYear: 8.5,
      fiveYear: 9.1,
    },
    riskProfile: "High Growth",
    minBalance: 5000,
    features: ["High returns", "Ethical investment options", "Financial advice"],
  },
  {
    id: "5",
    fundName: "UniSuper",
    productName: "Balanced",
    logo: "🎓",
    fees: {
      admin: 104,
      investment: 0.63,
      total: 1.02,
    },
    returns: {
      oneYear: 8.7,
      threeYear: 7.4,
      fiveYear: 8.3,
    },
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["Education sector focus", "Flexible investment", "Insurance options"],
  },
  {
    id: "6",
    fundName: "Sunsuper (now Australian Retirement Trust)",
    productName: "Lifecycle Investment",
    logo: "☀️",
    fees: {
      admin: 88,
      investment: 0.59,
      total: 0.98,
    },
    returns: {
      oneYear: 8.9,
      threeYear: 7.6,
      fiveYear: 8.5,
    },
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["Age-based investing", "Competitive fees", "Strong governance"],
  },
  {
    id: "7",
    fundName: "HESTA",
    productName: "Core Pool",
    logo: "🏥",
    fees: {
      admin: 93,
      investment: 0.64,
      total: 1.07,
    },
    returns: {
      oneYear: 8.3,
      threeYear: 7.1,
      fiveYear: 7.9,
    },
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["Health sector expertise", "Ethical investments", "Member education"],
  },
  {
    id: "8",
    fundName: "QSuper (now Australian Retirement Trust)",
    productName: "Lifetime",
    logo: "🏛️",
    fees: {
      admin: 110,
      investment: 0.68,
      total: 1.12,
    },
    returns: {
      oneYear: 8.6,
      threeYear: 7.3,
      fiveYear: 8.0,
    },
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["Lifetime pension option", "Public sector focus", "Comprehensive insurance"],
  },
  {
    id: "9",
    fundName: "Cbus",
    productName: "Growth (Cbus MySuper)",
    logo: "🏗️",
    fees: {
      admin: 104,
      investment: 0.62,
      total: 1.01,
    },
    returns: {
      oneYear: 9.4,
      threeYear: 8.1,
      fiveYear: 8.8,
    },
    riskProfile: "Growth",
    minBalance: 0,
    features: ["Construction industry", "Strong returns", "Income stream options"],
  },
  {
    id: "10",
    fundName: "Australian Ethical Super",
    productName: "Balanced",
    logo: "🌱",
    fees: {
      admin: 135,
      investment: 0.79,
      total: 1.35,
    },
    returns: {
      oneYear: 7.8,
      threeYear: 6.8,
      fiveYear: 7.5,
    },
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["100% ethical investing", "Climate positive", "Transparent reporting"],
  },
  {
    id: "11",
    fundName: "Colonial First State",
    productName: "Conservative",
    logo: "🛡️",
    fees: {
      admin: 125,
      investment: 0.85,
      total: 1.42,
    },
    returns: {
      oneYear: 5.2,
      threeYear: 4.8,
      fiveYear: 5.5,
    },
    riskProfile: "Conservative",
    minBalance: 10000,
    features: ["Low volatility", "Capital protection focus", "Established provider"],
  },
  {
    id: "12",
    fundName: "MLC Super",
    productName: "MySuper",
    logo: "🏦",
    fees: {
      admin: 118,
      investment: 0.73,
      total: 1.28,
    },
    returns: {
      oneYear: 8.1,
      threeYear: 6.9,
      fiveYear: 7.7,
    },
    riskProfile: "Balanced",
    minBalance: 0,
    features: ["Personal advice", "Insurance flexibility", "Investment choice"],
  },
];

export interface UserProfile {
  age: number;
  currentBalance: number;
  salary: number;
  riskTolerance: "low" | "medium" | "high";
  retirementAge: number;
  ethicalInvesting: boolean;
  insuranceNeeded: boolean;
}

/**
 * Calculates suitability score for a super fund based on user profile preferences.
 * 
 * Scoring Algorithm:
 * - Risk profile matching: 40 points (baseline for risk compatibility)
 * - Fees score: 30 points (lower fees = higher score)
 * - Returns score: 20 points (5-year performance)
 * - Minimum balance: 10 points (if user meets fund minimum)
 * 
 * Optional Bonuses (when profile flags are enabled):
 * - ESG rating bonus: 0-15 points (when ethicalInvesting=true, based on esgRating field)
 * - Insurance bonus: 5-10 points (when insuranceNeeded=true, based on insuranceDetails coverage)
 * 
 * Total score is capped at 100 points.
 * 
 * @param fund - The super fund to evaluate
 * @param profile - User's investment profile and preferences
 * @returns Suitability score between 0-100
 */
export function calculateSuitability(fund: SuperFund, profile: UserProfile): number {
  let score = 0;
  
  // Risk profile matching (40 points)
  const riskMap = {
    low: "Conservative",
    medium: "Balanced",
    high: "Growth",
  };
  
  if (fund.riskProfile === riskMap[profile.riskTolerance]) {
    score += 40;
  } else if (
    (profile.riskTolerance === "medium" && fund.riskProfile === "Growth") ||
    (profile.riskTolerance === "high" && fund.riskProfile === "High Growth")
  ) {
    score += 30;
  } else if (fund.riskProfile === "Balanced") {
    score += 25;
  } else {
    score += 10;
  }
  
  // Fees score (30 points) - lower is better, consider tiered fees if available
  const effectiveFees = (() => {
    if (fund.tieredFees && fund.tieredFees.length > 0) {
      // Find appropriate tier based on user's current balance
      const tier = fund.tieredFees.find(
        t => profile.currentBalance >= t.minBalance && 
             (t.maxBalance === undefined || profile.currentBalance < t.maxBalance)
      );
      return tier ? tier.totalFee : fund.tieredFees[0].totalFee;
    }
    return fund.fees?.total ?? 1.5; // Default to high fee if not specified
  })();
  
  const avgFees = 1.1;
  if (effectiveFees < 0.9) {
    score += 30;
  } else if (effectiveFees < 1.0) {
    score += 25;
  } else if (effectiveFees < avgFees) {
    score += 20;
  } else {
    score += 10;
  }
  
  // Returns score (20 points)
  if (fund.returns.fiveYear > 8.5) {
    score += 20;
  } else if (fund.returns.fiveYear > 8.0) {
    score += 15;
  } else if (fund.returns.fiveYear > 7.5) {
    score += 10;
  } else {
    score += 5;
  }
  
  // Minimum balance check (10 points)
  if (profile.currentBalance >= fund.minBalance) {
    score += 10;
  }
  
  // ESG rating bonus (0-15 points) when ethical investing preference is active
  if (profile.ethicalInvesting && fund.esgRating !== undefined) {
    // ESG rating is 0-100, convert to 0-15 bonus points
    const esgBonus = Math.round((fund.esgRating / 100) * 15);
    score += Math.min(esgBonus, 15);
  }

  // Insurance bonus (5-10 points) when insurance is needed
  if (profile.insuranceNeeded && fund.insuranceDetails) {
    // Check coverage completeness for bonus calculation
    const hasDeathCover = fund.insuranceDetails.deathCover !== undefined;
    const hasTPD = fund.insuranceDetails.tpdCover !== undefined;
    const hasIncomeProtection = fund.insuranceDetails.incomeProtection !== undefined;
    
    // More complete coverage = higher bonus
    if (hasDeathCover && hasTPD && hasIncomeProtection) {
      score += 10; // Full coverage bonus
    } else if (hasDeathCover || hasTPD) {
      score += 7; // Partial coverage bonus
    } else {
      score += 5; // Basic insurance available
    }
  }
  
  return Math.min(score, 100);
}
