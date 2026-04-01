import { z } from "zod";

// Fee structure for standard fees
const FeesSchema = z.object({
  admin: z.number().nonnegative(),
  investment: z.number().nonnegative(),
  total: z.number().nonnegative(),
});

// Tiered fee structure
const TieredFeesSchema = z.object({
  tier: z.string(),
  minBalance: z.number().nonnegative(),
  maxBalance: z.number().nonnegative().optional(),
  adminFee: z.number().nonnegative(),
  investmentFee: z.number().nonnegative(),
  totalFee: z.number().nonnegative(),
});

// Returns structure
const ReturnsSchema = z.object({
  oneYear: z.number(),
  threeYear: z.number(),
  fiveYear: z.number(),
});

// Risk profile enum
const RiskProfileSchema = z.enum([
  "Conservative",
  "Balanced",
  "Growth",
  "High Growth",
]);

// Insurance details
const InsuranceDetailsSchema = z.object({
  deathCover: z.number().nonnegative().optional(),
  tpdCover: z.number().nonnegative().optional(), // Total and Permanent Disability
  incomeProtection: z.number().nonnegative().optional(),
  premium: z.number().nonnegative().optional(),
});

// Asset allocation
const AssetAllocationSchema = z.object({
  cash: z.number().min(0).max(100),
  fixedInterest: z.number().min(0).max(100),
  australianEquities: z.number().min(0).max(100),
  internationalEquities: z.number().min(0).max(100),
  property: z.number().min(0).max(100),
  alternatives: z.number().min(0).max(100),
});

// ABN validation: 11 digits (Australian Business Number)
const ABN_REGEX = /^\d{11}$/;
const ABNSchema = z
  .string()
  .regex(ABN_REGEX, "ABN must be exactly 11 digits");

// USI validation: Unique Superannuation Identifier (format: 11-14 digits with optional hyphens)
const USI_REGEX = /^\d{2}-\d{3}-\d{3}[\d-]{0,5}$/;
const USISchema = z
  .string()
  .regex(USI_REGEX, "USI must be in format XX-XXX-XXX or XX-XXX-XXXXXX");

// Main SuperFund schema
export const SuperFundSchema = z.object({
  // Required fields
  id: z.string().min(1, "ID is required"),
  fundName: z.string().min(1, "Fund name is required"),
  productName: z.string().min(1, "Product name is required"),
  logo: z.string().min(1, "Logo is required"),
  abn: ABNSchema,
  usi: USISchema,
  
  // Fees: either standard fees OR tiered fees
  fees: FeesSchema.optional(),
  tieredFees: z.array(TieredFeesSchema).min(1).optional(),
  
  // Returns
  returns: ReturnsSchema,
  
  // Risk profile
  riskProfile: RiskProfileSchema,
  
  // Minimum balance
  minBalance: z.number().nonnegative().default(0),
  
  // Features
  features: z.array(z.string()).default([]),
  
  // Optional fields
  esgRating: z.number().min(0).max(100).optional(),
  insuranceDetails: InsuranceDetailsSchema.optional(),
  assetAllocation: AssetAllocationSchema.optional(),
  
  // Website URL
  website: z.string().url().optional(),
  
  // Last updated timestamp
  lastUpdated: z.string().datetime().or(z.date()),
});

// Refinement to ensure at least one fee structure exists
export const SuperFundSchemaWithValidation = SuperFundSchema.refine(
  (data) => data.fees !== undefined || (data.tieredFees !== undefined && data.tieredFees.length > 0),
  {
    message: "Either fees or tieredFees must be provided",
    path: ["fees"],
  }
);

// Export TypeScript type
export type SuperFund = z.infer<typeof SuperFundSchema>;
export type SuperFundWithValidation = z.infer<typeof SuperFundSchemaWithValidation>;