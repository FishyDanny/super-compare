# Superannuation Platform Implementation

## TL;DR

> **Quick Summary**: Implement 100% of DEVELOPMENT_PLAN.md - a superannuation education platform for young Australians (18-35) with actuarial compounding calculator, tax calculator, enhanced data schema, and analytics tracking.
>
> **Deliverables**:
> - Enhanced JSON data schema for 5 major super funds with real data
> - Actuarial compounding calculator with 11.5% SG, tax offsets, inflation
> - Interactive Tax Calculator component
> - Recharts-powered timeline visualizations
> - Vercel Analytics event tracking
> - Comprehensive test suite (TDD approach)
> - Disclaimer modal for financial liability
>
> **Estimated Effort**: Medium-Large (estimated 35-45 tasks across 6 waves)
> **Parallel Execution**: YES - 6 waves with 3-8 tasks each
> **Critical Path**: Vitest Setup → JSON Schema → Compounding Calculator → Tax Calculator → Visualization → Analytics

---

## Context

### Original Request
Implement everything in DEVELOPMENT_PLAN.md - a superannuation life-cycle education platform targeting 18-35 year olds. The platform should demystify complex Australian Super options through visualizations and educational content.

### Interview Summary
**Key Discussions**:
- **Test Strategy**: TDD confirmed - must set up Vitest FIRST before any feature implementation
- **Data Scope**: 5 major funds (not all 12), production-quality schema with multi-tier fees
- **Calculator Scope**: Super contributions tax only (15%), NOT comprehensive financial planner
- **Visualization**: Recharts for timeline and donut charts (already installed)
- **Framework**: Continue with Vite+React (not Next.js), pure client-side
- **Liability**: Strict disclaimer UI/UX required before showing projections (financial advice territory)

**Research Findings**:
- **Recharts v2.15.4**: Ready to use, supports Line/Area/Pie charts
- **Test Infrastructure**: ZERO exists - no Vitest, no test files, no testing library
- **Current Data**: 12 hardcoded funds with basic schema, needs upgrade
- **Super Guarantee Rate**: 11.5% (2024-25 legislated rate)
- **Contributions Tax**: 15% on concessional contributions
- **Inflation Rate**: Use 2.5% (RBA target) as default

### Metis Review
**Identified Gaps** (addressed):
- **Vitest Setup**: CRITICAL - no test infrastructure, must create first
- **Disclaimer Modal**: REQUIRED before projections (legal liability)
- **Data Validation**: Need Zod schema for imported fund data quality
- **Edge Cases**: User input bounds (age 18-80, balance $0-$10M, salary bounds)
- **Scope Lockdown**: No APRA API, no auth, no retirement income projections
- **5 vs 12 Funds**: DEVELOPMENT_PLAN says "5 major funds", current has 12 - scale down to 5 production-quality
- **Multi-tier Fees**: Variable fees based on balance (e.g., $0-50k: admin $52, $50k+: tiered)

---

## Work Objectives

### Core Objective
Transform the prototype into a production-ready educational platform with accurate actuarial calculations, enhanced data quality, and proper liability disclaimers.

### Concrete Deliverables
1. **Vitest test infrastructure** - Setup with testing-library for TDD
2. **Enhanced SuperFund schema** - Zod-validated, multi-tier fees, ESG ratings, PDS summaries
3. **`calculateCompoundedReturns()` utility** - Accurate actuarial calculations
4. **`ProjectionChart` component** - Timeline visualization with Recharts
5. **`TaxCalculator` component** - Interactive contributions tax calculator
6. **`DisclaimerModal` component** - Legal disclaimer before projections
7. **Vercel Analytics integration** - Event tracking for comparison funnel
8. **Updated `SuperFundCard`** - Display new schema fields

### Definition of Done
- [ ] All tests pass (`npm run test`)
- [ ] TypeScript compiles without errors (`npm run build`)
- [ ] Disclaimer modal shows before projections
- [ ] Tax calculator shows accurate 15% contributions tax
- [ ] Timeline chart displays compounded growth over time
- [ ] Vercel Analytics tracks questionnaire completion + fund card clicks
- [ ] 5 production-quality funds with enhanced schema loaded
- [ ] No hardcoded magic strings in calculations (extract to constants)

### Must Have
- Vitest + @testing-library/react setup (TDD prerequisite)
- Zod schema for SuperFund data validation
- Compounding calculator with 11.5% SG, 15% tax, user-configurable inflation
- Disclaimer modal before showing projections
- Input validation with bounds (age, balance, salary)
- Vercel Analytics event tracking
- Test coverage for core calculations

### Must NOT Have (Guardrails)
- **NO APRA API integration** - Static JSON data only (DEVELOPMENT_PLAN Topic 1 is future work)
- **NO user authentication/accounts** - Educational tool, not a registered financial service
- **NO retirement income projections** - Would cross into comprehensive financial advice
- **NO insurance product recommendations** - Separate domain, separate liability
- **NO Monte Carlo simulations** - Deterministic compound interest only
- **NO comprehensive financial planning** - Super contributions tax ONLY
- **NO ML-based recommendations** - Keep rule-based suitability scoring
- **NO analytics dashboard** - Event tracking ONLY, no internal A/B test UI
- **NO user PII logging** - Aggregate metrics only, no exact salary/balance in events

---

## Verification Strategy (MANDATORY)

> **ZERO HUMAN INTERVENTION** — ALL verification is agent-executed. No exceptions.
> Acceptance criteria requiring "user manually tests/confirms" are FORBIDDEN.

### Test Decision
- **Infrastructure exists**: NO
- **Automated tests**: TDD (tests-first approach)
- **Framework**: Vitest + @testing-library/react
- **TDD Workflow**: RED (write failing test) → GREEN (minimal impl) → REFACTOR

### QA Policy
Every task MUST include agent-executed QA scenarios (see TODO template below).
Evidence saved to `.sisyphus/evidence/task-{N}-{scenario-slug}.{ext}`.

- **Frontend/UI**: Use Playwright (playwright skill) — Navigate, interact, assert DOM, screenshot
- **Unit/Integration**: Use Vitest — Run tests, check coverage
- **Type Safety**: Use `tsc --noEmit` — Verify no TypeScript errors

---

## Execution Strategy

### Parallel Execution Waves

> Maximize throughput by grouping independent tasks into parallel waves.
> Each wave completes before the next begins.
> Target: 5-8 tasks per wave. Fewer than 3 per wave (except final) = under-splitting.

```
Wave 1 (Infrastructure Foundation - MUST BE SEQUENTIAL):
├── Task 1: Vitest + Testing Library Setup [quick]
├── Task 2: Test Setup File Creation [quick]
├── Task 3: Package.json Test Scripts [quick]
└── Task 4: Root Test File (smoke test) [quick]

Wave 2 (Data Layer - MAX PARALLEL after Wave 1):
├── Task 5: SuperFund Zod Schema Definition [quick]
├── Task 6: Constants File (tax rates, SG, limits) [quick]
├── Task 7: Data Validation Utility [quick]
├── Task 8: Enhanced SuperFund Interface [quick]
├── Task 9: Sample JSON Data for 5 Funds [unspecified-high]
├── Task 10: Data Loader Function [quick]
└── Task 11: Suitability Score Update [quick]

Wave 3 (Calculator Core - SEQUENTIAL DEPENDENCIES):
├── Task 12: Compounding Calculator Test [quick]
├── Task 13: Compounding Calculator Implementation [deep]
├── Task 14: Calculator Accuracy Verification [quick]
└── Task 15: Calculator Edge Cases [deep]

Wave 4 (UI Components - MAX PARALLEL):
├── Task 16: Disclaimer Modal Test [quick]
├── Task 17: Disclaimer Modal Component [visual-engineering]
├── Task 18: ProjectionChart Test [quick]
├── Task 19: ProjectionChart Component [visual-engineering]
├── Task 20: TaxCalculator Test [quick]
├── Task 21: TaxCalculator Component [visual-engineering]
└── Task 22: SuperFundCard Update [visual-engineering]

Wave 5 (Analytics + Integration):
├── Task 23: Vercel Analytics Install [quick]
├── Task 24: Analytics Event Types [quick]
├── Task 25: Questionnaire Analytics [quick]
├── Task 26: Results Analytics [quick]
├── Task 27: Fund Card Click Analytics [quick]
└── Task 28: Analytics Privacy Check [quick]

Wave 6 (Polish + Final QA):
├── Task 29: Input Validation Enhancement [quick]
├── Task 30: Responsive Design Review [visual-engineering]
├── Task 31: Accessibility Audit [quick]
├── Task 32: Performance Optimization [quick]
├── Task 33: Error Handling [quick]
└── Task 34: Final Integration Test [deep]

Critical Path: Task 1 → Task 5 → Task 12 → Task 13 → Task 19 → Task 21 → Task 34
Parallel Speedup: ~60% faster than sequential
Max Concurrent: 8 (Waves 2 & 4)
```

### Dependency Matrix

- **1-4**: — — Wave 2 (foundation), 1
- **5**: 1 — 8, 9, 10, 1
- **6**: — — 12, 13, 1
- **7**: 5 — 9, 10, 1
- **8**: 5 — 11, 1
- **9**: 5, 7 — 10, 1
- **10**: 5, 8, 9 — Wave 4, 1
- **11**: 8 — Wave 4, 1
- **12**: 1-4, 6 — 13, 1
- **13**: 12 — 14, 15, 19, 1
- **14**: 13 — 15, 1
- **15**: 13, 14 — 1
- **16**: 1-4 — 17, 1
- **17**: 16 — Wave 5, 1
- **18**: 13 — 19, 1
- **19**: 18 — Wave 6, 1
- **20**: 13 — 21, 1
- **21**: 20 — Wave 6, 1
- **22**: 10, 11 — 1
- **23**: — 24-27, 1
- **24**: 23 — 25-27, 1
- **25**: 24, 17 — 1
- **26**: 24, 19 — 1
- **27**: 24, 22 — 1
- **28**: 23-27 — 1
- **29**: 10 — 1
- **30**: 17, 19, 21 — 1
- **31**: 17, 19, 21 — 1
- **32**: 19, 21 — 1
- **33**: 10, 19, 21 — 1
- **34**: All previous — 1

---

## TODOs

> Implementation + Test = ONE Task. Never separate.
> EVERY task MUST have: Recommended Agent Profile + Parallelization info + QA Scenarios.

---

### Wave 1: Infrastructure Foundation (SEQUENTIAL)

**CRITICAL**: Wave 1 tasks MUST complete before any other work begins. TDD prerequisite.

- [x] 1. Vitest + Testing Library Setup

  **What to do**:
  - Install Vitest as dev dependency
  - Install @testing-library/react and @testing-library/jest-dom
  - Install jsdom environment for Vitest
  - Install @vitest/coverage-v8 for coverage reporting
  - Create vitest.config.ts with jsdom environment
  - Add test setup in package.json scripts

  **Must NOT do**:
  - Do NOT install Jest (use Vitest instead)
  - Do NOT skip coverage setup
  - Do NOT forget jsdom environment (needed for React Testing Library)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Dependency installation and configuration - straightforward setup
  - **Skills**: []
    - No specialized skills needed

  **Parallelization**:
  - **Can Run In Parallel**: NO - foundation task, blocks all others
  - **Parallel Group**: Wave 1 (Sequential)
  - **Blocks**: All Wave 2-6 tasks
  - **Blocked By**: None (can start immediately)

  **References**:
  - `package.json` - Current dependencies and scripts structure
  - `vite.config.ts` - Existing Vite configuration
  - No test files exist yet (verified by glob search)

  **Acceptance Criteria**:
  - [ ] `vitest` installed and version recorded
  - [ ] `@testing-library/react` installed
  - [ ] `@testing-library/jest-dom` installed
  - [ ] `jsdom` installed
  - [ ] `@vitest/coverage-v8` installed
  - [ ] `vitest.config.ts` created with jsdom environment
  - [ ] `package.json` has `"test": "vitest"` script
  - [ ] `package.json` has `"test:coverage": "vitest run --coverage"` script

  **QA Scenarios**:
  ```
  Scenario: Vitest runs successfully
    Tool: Bash
    Preconditions: Clean npm install completed
    Steps:
      1. npm run test
      2. Assert output contains "vitest" and shows test summary
    Expected Result: Vitest runner starts, shows "no tests found" or passes smoke test
    Failure Indicators: "vitest: command not found" or "cannot find module"
    Evidence: .sisyphus/evidence/task-01-vitest-run.txt

  Scenario: Coverage reporting works
    Tool: Bash
    Preconditions: At least one test file exists
    Steps:
      1. npm run test:coverage
      2. Assert output shows coverage percentage table
    Expected Result: Coverage report generated with % columns
    Failure Indicators: "coverage plugin not found" or "coverage reporter missing"
    Evidence: .sisyphus/evidence/task-01-coverage.txt
  ```

  **Commit**: NO (groups with Wave 1)
  - Pre-commit: None

- [x] 2. Test Setup File Creation

  **What to do**:
  - Create `src/test/setup.ts` file
  - Import `@testing-library/jest-dom` for extended matchers
  - Add global setup for cleanup after each test
  - Create `src/__tests__/setup.test.ts` as smoke test
  - Write a simple passing test to verify setup works

  **Must NOT do**:
  - Do NOT add browser-specific globals (use jsdom)
  - Do NOT configure module resolution (use existing Vite config)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Creating test utility files - simple, straightforward
  - **Skills**: []
    - No specialized skills needed

  **Parallelization**:
  - **Can Run In Parallel**: NO - must wait for Task 1
  - **Parallel Group**: Wave 1 (Sequential after T1)
  - **Blocks**: All test-writing tasks
  - **Blocked By**: Task 1

  **References**:
  - `vite.config.ts` - Path alias configuration (@/)
  - `vitest.config.ts` (created in T1) - Setup file path

  **Acceptance Criteria**:
  - [ ] `src/test/setup.ts` exists
  - [ ] Imports `@testing-library/jest-dom`
  - [ ] `src/__tests__/setup.test.ts` exists
  - [ ] Test file uses `describe`, `it`, `expect` from Vitest
  - [ ] Test passes: `npm run test`

  **QA Scenarios**:
  ```
  Scenario: Setup file imports jest-dom
    Tool: Bash
    Preconditions: Task 1 completed
    Steps:
      1. cat src/test/setup.ts
      2. Assert file contains "@testing-library/jest-dom"
    Expected Result: File imports jest-dom matchers
    Failure Indicators: File missing or import missing
    Evidence: .sisyphus/evidence/task-02-setup-file.txt

  Scenario: Smoke test passes
    Tool: Bash
    Preconditions: T1 and T2 completed
    Steps:
      1. npm run test
      2. Assert output shows "passed" or "1 passed"
    Expected Result: At least one test passes
    Failure Indicators: "failed" or "no tests found"
    Evidence: .sisyphus/evidence/task-02-smoke-test.txt
  ```

  **Commit**: NO (groups with Wave 1)

- [x] 3. Package.json Test Scripts

  **What to do**:
  - Ensure `"test": "vitest"` script exists
  - Ensure `"test:watch": "vitest watch"` script exists
  - Ensure `"test:coverage": "vitest run --coverage"` script exists
  - Ensure `"test:ui": "vitest --ui"` script exists (optional but useful)
  - Verify scripts work by running each

  **Must NOT do**:
  - Do NOT add scripts that conflict with existing ones
  - Do NOT use `npm test` instead of `vitest` directly

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Script additions - simple configuration
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO - must wait for T1
  - **Parallel Group**: Wave 1 (Sequential after T1)
  - **Blocks**: Task 4
  - **Blocked By**: Task 1

  **References**:
  - `package.json` - Current scripts section

  **Acceptance Criteria**:
  - [ ] `package.json` has `"test"` script
  - [ ] `package.json` has `"test:watch"` script
  - [ ] `package.json` has `"test:coverage"` script
  - [ ] `npm run test` executes without error

  **QA Scenarios**:
  ```
  Scenario: All test scripts execute
    Tool: Bash
    Preconditions: T1-T3 completed
    Steps:
      1. npm run test -- --run
      2. Assert exit code is 0
    Expected Result: Vitest runs and exits cleanly
    Failure Indicators: Exit code non-zero, script not found
    Evidence: .sisyphus/evidence/task-03-scripts.txt
  ```

  **Commit**: NO (groups with Wave 1)

- [x] 4. Root Test File (smoke test)

  **What to do**:
  - Write `src/__tests__/app.test.ts` as integration smoke test
  - Test that App component renders without crashing
  - Test that router navigation works between pages
  - Verify critical paths: Index → Questionnaire → Results

  **Must NOT do**:
  - Do NOT write exhaustive unit tests here (smoke test only)
  - Do NOT mock components unnecessarily

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Simple smoke test - straightforward
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO - must wait for T1-T3
  - **Parallel Group**: Wave 1 (Sequential after T3)
  - **Blocks**: Wave 2
  - **Blocked By**: Task 1, 2, 3

  **References**:
  - `src/App.tsx:20-26` - Route structure (/, /questionnaire, /results)
  - `src/pages/Index.tsx` - Landing page component
  - `src/pages/Questionnaire.tsx` - Form page component
  - `src/pages/Results.tsx` - Results page component

  **Acceptance Criteria**:
  - [ ] `src/__tests__/app.test.ts` exists
  - [ ] Test imports `App` from `@/App`
  - [ ] Test uses `@testing-library/react` render function
  - [ ] Test passes: `npm run test`
  - [ ] Test verifies router renders Index at `/`

  **QA Scenarios**:
  ```
  Scenario: Smoke test verifies App renders
    Tool: Bash
    Preconditions: T1-T4 completed
    Steps:
      1. npm run test -- src/__tests__/app.test.ts
      2. Assert output shows "passed" for App smoke test
    Expected Result: App component renders without crashing
    Failure Indicators: "Cannot find module" or render errors
    Evidence: .sisyphus/evidence/task-04-smoke-app.txt

  Scenario: Router navigation works
    Tool: Bash
    Preconditions: T1-T4 completed
    Steps:
      1. npm run test -- src/__tests__/app.test.ts
      2. Assert test verifies route to /questionnaire works
    Expected Result: Router navigates to questionnaire page
    Failure Indicators: Navigation fails or route not found
    Evidence: .sisyphus/evidence/task-04-router.txt
  ```

  **Commit**: YES (Wave 1 complete)
  - Message: `feat(testing): setup vitest and testing-library infrastructure`
  - Files: `package.json`, `vitest.config.ts`, `src/test/setup.ts`, `src/__tests__/setup.test.ts`, `src/__tests__/app.test.ts`
  - Pre-commit: `npm run test`

---

### Wave 2: Data Layer (MAXIMUM PARALLEL after Wave 1)

**CRITICAL**: Wave 2 tasks can run in parallel after Wave 1 completes. Maximize throughput.

- [x] 5. SuperFund Zod Schema Definition

  **What to do**:
  - Create `src/schemas/superFund.schema.ts` file
  - Define comprehensive Zod schema for SuperFund data
  - Include multi-tier fee structure validation
  - Include ESG rating validation
  - Include insurance details validation
  - Include historical performance metadata validation
  - Add ABN/USI identifier validation
  - Export type `SuperFundSchema` derived from Zod schema

  **Must NOT do**:
  - Do NOT use `any` type anywhere
  - Do NOT make all fields optional (required fields must be required)
  - Do NOT skip validation regex patterns (ABN format, USI format)

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Schema definition - straightforward type constraints
  - **Skills**: []
    - No specialized skills needed, just Zod knowledge

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with T6, T7, T8)
  - **Blocks**: Task 9, 10
  - **Blocked By**: Wave 1 completion

  **References**:
  - `src/data/superFunds.ts:1-19` - Current interface structure
  - `src/data/superFunds.ts:21-250` - Existing hardcoded funds (as reference)
  - Zod documentation: `https://zod.dev/` - Schema validation

  **Acceptance Criteria**:
  - [ ] `src/schemas/superFund.schema.ts` exists
  - [ ] Defines `SuperFundSchema` using `z.object()`
  - [ ] Validates: fundName (string, required), productName (string), logo (string)
  - [ ] Validates: fees object with multi-tier structure
  - [ ] Validates: returns object with numeric values
  - [ ] Validates: riskProfile enum (Conservative/Balanced/Growth/High Growth)
  - [ ] Validates: abn (Australian Business Number - 11 digits)
  - [ ] Validates: usi (Unique Superannuation Identifier - format)
  - [ ] Validates: website (URL format)
  - [ ] Validates: lastUpdated (date format)
  - [ ] Export type: `type SuperFund = z.infer<typeof SuperFundSchema>`

  **QA Scenarios**:
  ```
  Scenario: Schema validates correct data
    Tool: Bash
    Preconditions: T5 completed, T1-T4 tests passing
    Steps:
      1. Create test file: src/schemas/__tests__/superFund.schema.test.ts
      2. Test with valid fund data (all required fields present)
      3. Assert SuperFundSchema.parse(validData) succeeds
    Expected Result: Parse returns typed object without errors
    Failure Indicators: ZodError thrown on valid data
    Evidence: .sisyphus/evidence/task-05-valid.txt

  Scenario: Schema rejects invalid data
    Tool: Bash
    Preconditions: T5 completed
    Steps:
      1. Test with missing fundName
      2. Assert ZodError thrown with "required" message
      3. Test with invalid riskProfile (not in enum)
      4. Assert ZodError thrown
      5. Test with negative admin fee
      6. Assert ZodError thrown
    Expected Result: Validation fails with descriptive errors
    Failure Indicators: Invalid data accepted, no error thrown
    Evidence: .sisyphus/evidence/task-05-invalid.txt
  ```

  **Commit**: NO (groups with Wave 2)

- [x] 6. Constants File (tax rates, SG, limits)

  **What to do**:
  - Create `src/constants/financial.constants.ts` file
  - Define all Australian superannuation financial constants
  - SUPER_GUARANTEE_RATE = 0.115 (11.5%)
  - CONTRIBUTIONS_TAX_RATE = 0.15 (15%)
  - EARNINGS_TAX_RATE = 0.15 (15%)
  - INFLATION_RATE_DEFAULT = 0.025 (2.5%)
  - CONCESSIONAL_CAP = 30000 (2024-25)
  - DIVISION_293_THRESHOLD = 250000 (high earner threshold)
  - PRESERVATION_AGE_MIN = 55 (earliest access)
  - PRESERVATION_AGE_MAX = 60 (latest access)
  - Add JSDoc comments with year/legislation references

  **Must NOT do**:
  - Do NOT hardcode these values elsewhere (single source of truth)
  - Do NOT use magic numbers in calculations

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Constant file creation - straightforward
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with T5, T7, T8)
  - **Blocks**: Task 12, 13
  - **Blocked By**: Wave 1 completion

  **References**:
  - ATO website - Current super guarantee rate
  - DEVELOPMENT_PLAN.md - Requirements mention 11.5% SG
  - `src/data/superFunds.ts` - Where these constants will be used

  **Acceptance Criteria**:
  - [ ] `src/constants/financial.constants.ts` exists
  - [ ] Export `SUPER_GUARANTEE_RATE = 0.115`
  - [ ] Export `CONTRIBUTIONS_TAX_RATE = 0.15`
  - [ ] Export `EARNINGS_TAX_RATE = 0.15`
  - [ ] Export `INFLATION_RATE_DEFAULT = 0.025`
  - [ ] Export `CONCESSIONAL_CAP = 30000`
  - [ ] Export `DIVISION_293_THRESHOLD = 250000`
  - [ ] Export `PRESERVATION_AGE_MIN = 55`
  - [ ] Export `PRESERVATION_AGE_MAX = 60`
  - [ ] All constants have JSDoc comments with year references
  - [ ] File has TypeScript strict typing (no `any`)

  **QA Scenarios**:
  ```
  Scenario: Constants export correctly
    Tool: Bash
    Preconditions: T6 completed
    Steps:
      1. Create test file: src/constants/__tests__/financial.constants.test.ts
      2. Import all constants
      3. Assert SUPER_GUARANTEE_RATE === 0.115
      4. Assert CONTRIBUTIONS_TAX_RATE === 0.15
      5. Assert INFLATION_RATE_DEFAULT === 0.025
    Expected Result: All constants match expected values
    Failure Indicators: Import errors, wrong values
    Evidence: .sisyphus/evidence/task-06-constants.txt

  Scenario: Constants are immutable
    Tool: Bash
    Steps:
      1. Test that constants are typed as const or readonly
      2. Assert TypeScript error when trying to reassign
    Expected Result: Compilation error on reassignment attempt
    Failure Indicators: No error, constant is mutable
    Evidence: .sisyphus/evidence/task-06-immutable.txt
  ```

  **Commit**: NO (groups with Wave 2)

- [x] 7. Data Validation Utility

  **What to do**:
  - Create `src/utils/dataValidation.ts` file
  - Export `validateSuperFund(data: unknown): SuperFund` function
  - Use Zod schema to parse and validate
  - Log validation errors with meaningful messages
  - Export `validateSuperFundsArray(data: unknown[]): SuperFund[]` function
  - Handle partial failures gracefully (skip invalid, keep valid)
  - Add JSDoc with usage examples

  **Must NOT do**:
  - Do NOT throw raw ZodError (wrap in meaningful error message)
  - Do NOT silently skip validation errors (log them)
  - Do NOT return `any` type

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Utility function - straightforward
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with T5, T6, T8)
  - **Blocks**: Task 9, 10
  - **Blocked By**: Wave 1 completion, Task 5

  **References**:
  - `src/schemas/superFund.schema.ts` (created in T5) - Zod schema to use
  - Zod documentation - Error handling patterns

  **Acceptance Criteria**:
  - [ ] `src/utils/dataValidation.ts` exists
  - [ ] `validateSuperFund(data: unknown): SuperFund` function exported
  - [ ] Function throws meaningful error on invalid data
  - [ ] Function returns typed SuperFund on valid data
  - [ ] `validateSuperFundsArray(data: unknown[]): SuperFund[]` exported
  - [ ] Array validation skips invalid items (doesn't fail entire array)
  - [ ] Invalid items are logged with error details
  - [ ] TypeScript strict mode: no `any` types

  **QA Scenarios**:
  ```
  Scenario: Valid data passes validation
    Tool: Bash
    Preconditions: T5-T7 completed
    Steps:
      1. Create test file: src/utils/__tests__/dataValidation.test.ts
      2. Test validateSuperFund with known good data
      3. Assert returns typed SuperFund object
    Expected Result: Function returns parsed data
    Failure Indicators: ZodError on valid data
    Evidence: .sisyphus/evidence/task-07-valid.txt

  Scenario: Invalid data fails with meaningful error
    Tool: Bash
    Steps:
      1. Test validateSuperFund with missing required fields
      2. Assert error message contains field name
      3. Test with negative admin fee
      4. Assert error message mentions "fee"
    Expected Result: Descriptive error messages
    Failure Indicators: Generic error, no field details
    Evidence: .sisyphus/evidence/task-07-error.txt

  Scenario: Array validation skips invalid items
    Tool: Bash
    Steps:
      1. Test validateSuperFundsArray with mixed valid/invalid data
      2. Assert returns array of valid items only
      3. Assert console.warn called for invalid items
    Expected Result: Valid items returned, invalid logged
    Failure Indicators: Entire array rejected on one invalid item
    Evidence: .sisyphus/evidence/task-07-array.txt
  ```

  **Commit**: NO (groups with Wave 2)

- [x] 8. Enhanced SuperFund Interface

  **What to do**:
  - Update existing `SuperFund` interface in `src/data/superFunds.ts`
  - Add fields from Zod schema (abn, usi, website, lastUpdated)
  - Add multi-tier fee structure fields
  - Add ESG rating field
  - Add insurance details field
  - Add asset allocation field
  - Add historical performance metadata
  - Add JSDoc comments for each field
  - Ensure backward compatibility with existing code

  **Must NOT do**:
  - Do NOT break existing `SuperFundCard.tsx` (ensure backward compatible)
  - Do NOT remove existing fields (fees, returns, riskProfile must remain)
  - Do NOT use `any` type anywhere

  **Recommended Agent Profile**:
  - **Category**: `quick`
    - Reason: Type interface enhancement - straightforward
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2 (with T5, T6, T7)
  - **Blocks**: Task 11
  - **Blocked By**: Wave 1 completion, Task 5

  **References**:
  - `src/data/superFunds.ts:1-19` - Current interface definition
  - `src/schemas/superFund.schema.ts` (created in T5) - Schema to match
  - `src/components/SuperFundCard.tsx` - Component using the interface

  **Acceptance Criteria**:
  - [ ] `SuperFund` interface updated in `src/data/superFunds.ts`
  - [ ] All existing fields preserved (id, fundName, productName, logo, fees, returns, riskProfile, minBalance, features)
  - [ ] New fields added: abn, usi, website, lastUpdated
  - [ ] New fees structure: tieredFees (optional, array of { minBalance, maxBalance, adminFee, investmentFee })
  - [ ] New field: esgRating (optional, ESG score 0-100)
  - [ ] New field: insuranceDetails (optional, { lifeCover: boolean, tpd: boolean, incomeProtection: boolean })
  - [ ] New field: assetAllocation (optional, array of { assetClass, percentage })
  - [ ] All fields have JSDoc comments
  - [ ] TypeScript compiles without errors

  **QA Scenarios**:
  ```
  Scenario: Interface matches Zod schema
    Tool: Bash
    Preconditions: T5 and T8 completed
    Steps:
      1. Create test file: src/data/__tests__/interfaceMatch.test.ts
      2. Import SuperFund interface and SuperFundSchema
      3. Assert TypeScript type inference matches schema output
      4. Verify no TypeScript errors
    Expected Result: Types are compatible
    Failure Indicators: Type mismatch errors
    Evidence: .sisyphus/evidence/task-08-interface.txt

  Scenario: Backward compatibility maintained
    Tool: Bash
    Steps:
      1. Check existing SuperFundCard.tsx still compiles
      2. Run npm run build
      3. Assert no TypeScript errors
    Expected Result: Build succeeds without changes to existing files
    Failure Indicators: Type errors in existing components
    Evidence: .sisyphus/evidence/task-08-compat.txt
  ```

  **Commit**: NO (groups with Wave 2)

- [x] 9. Sample JSON Data for 5 Funds

  **What to do**:
  - Create `src/data/funds/` directory
  - Create individual JSON files for each of 5 major funds: AustralianSuper, Hostplus, REST Super, Aware Super, UniSuper
  - Populate with production-quality real data from fund websites
  - Include all fields from enhanced schema (abn, usi, website, lastUpdated, esgRating, insuranceDetails, assetAllocation)
  - Add lastUpdated timestamp within last 30 days
  - Create `src/data/funds/index.ts` to export all funds as array

  **Must NOT do**:
  - Do NOT include fictional/fake performance data (use real data)
  - Do NOT include all 12 funds (scale down to 5 as per DEVELOPMENT_PLAN)
  - Do NOT skip any required fields
  - Do NOT include stale data (>30 days old)

  **Recommended Agent Profile**:
  - **Category**: `unspecified-high`
    - Reason: Requires research and data curation - accuracy critical
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T10)
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 10
  - **Blocked By**: Wave 1, Task 5, Task 8

  **References**:
  - `src/schemas/superFund.schema.ts` - Schema to validate against
  - AustralianSuper, Hostplus, REST, Aware Super, UniSuper websites - Real fund data
  - APRA statistics - Performance benchmarks

  **Acceptance Criteria**:
  - [ ] `src/data/funds/` directory exists
  - [ ] 5 JSON files exist with real fund data
  - [ ] Each file contains all required fields
  - [ ] Each file has valid ABN (11 digits)
  - [ ] Each file has valid lastUpdated within 30 days
  - [ ] `src/data/funds/index.ts` exports array of 5 funds

  **QA Scenarios**:
  ```
  Scenario: All fund files validate successfully
    Tool: Bash
    Steps:
      1. Import all 5 fund files
      2. Run each through validateSuperFund()
      3. Assert all 5 pass validation
    Expected Result: All 5 funds validate without ZodError
    Failure Indicators: Any fund fails validation
    Evidence: .sisyphus/evidence/task-09-validate.txt

  Scenario: Fund data is recent
    Tool: Bash
    Steps:
      1. Check lastUpdated field in each fund file
      2. Assert date is within last 30 days
    Expected Result: All funds have recent dates
    Failure Indicators: Outdated data
    Evidence: .sisyphus/evidence/task-09-recent.txt
  ```

  **Commit**: NO (groups with Wave 2)

- [x] 10. Data Loader Function

  **What to do**:
  - Create `src/data/loadFunds.ts`
  - Export `loadFunds(): SuperFund[]` - loads all 5 validated funds
  - Export `getFundById(id: string)` - finds single fund by ID
  - Export `searchFunds(query: string)` - searches by name/features
  - Handle validation failures gracefully (skip invalid with warning)
  - Add JSDoc for all functions

  **Must NOT do**:
  - Do NOT return invalid funds (skip with console.warn)
  - Do NOT use `any` type
  - Do NOT make API calls (static files only)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T9)
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 22
  - **Blocked By**: Wave 1, Task 5, Task 7, Task 9

  **References**:
  - `src/data/funds/index.ts` - Fund JSON exports
  - `src/utils/dataValidation.ts` - Validation utilities

  **Acceptance Criteria**:
  - [ ] `loadFunds()` returns SuperFund[] with 5 items
  - [ ] `getFundById()` returns SuperFund or undefined
  - [ ] `searchFunds()` returns matching funds array
  - [ ] All functions have JSDoc comments

  **QA Scenarios**:
  ```
  Scenario: loadFunds returns all valid funds
    Tool: Bash
    Steps:
      1. Call loadFunds()
      2. Assert returns array of length 5
    Expected Result: 5 SuperFund objects returned
    Failure Indicators: Returns <5 funds
    Evidence: .sisyphus/evidence/task-10-load.txt
  ```

  **Commit**: NO (groups with Wave 2)

- [x] 11. Suitability Score Update

  **What to do**:
  - Update `calculateSuitability()` in `src/data/superFunds.ts`
  - Add ESG rating scoring (bonus 10-15 pts when ethicalInvesting=true)
  - Add insurance availability scoring (bonus 5-10 pts when insuranceNeeded=true)
  - Keep existing scoring baseline (40 pts risk, 30 pts fees, 20 pts returns, 10 pts balance)
  - Document scoring algorithm in JSDoc
  - Ensure score stays 0-100

  **Must NOT do**:
  - Do NOT change function signature (backward compatible)
  - Do NOT use ML or regression (rule-based only)
  - Do NOT exceed score 100

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 2
  - **Blocks**: Task 22
  - **Blocked By**: Wave 1, Task 8

  **References**:
  - `src/data/superFunds.ts:261-323` - Current implementation
  - New ESG and insurance fields from Task 8

  **Acceptance Criteria**:
  - [ ] ESG rating considered when ethicalInvesting=true
  - [ ] Insurance considered when insuranceNeeded=true
  - [ ] Score stays within 0-100 range
  - [ ] JSDoc explains algorithm

  **QA Scenarios**:
  ```
  Scenario: ESG affects score
    Tool: Bash
    Steps:
      1. Test score with ethicalInvesting=true vs false
      2. Assert ESG funds score higher with ethical preference
    Expected Result: Ethical preference affects score
    Failure Indicators: No score difference
    Evidence: .sisyphus/evidence/task-11-esg.txt

  Scenario: Score within bounds
    Tool: Bash
    Steps:
      1. Test worst case (low returns, high fees)
      2. Test best case (high returns, low fees, all bonuses)
      3. Assert score 0-100 in both cases
    Expected Result: Score never exceeds 100, never below 0
    Failure Indicators: Score > 100 or < 0
    Evidence: .sisyphus/evidence/task-11-bounds.txt
  ```

  **Commit**: YES (Wave 2 complete)
  - Message: `feat(data): add enhanced superannuation fund schema and data`
  - Files: `src/schemas/`, `src/data/funds/`, `src/data/loadFunds.ts`, `src/data/superFunds.ts`, `src/constants/`, `src/utils/dataValidation.ts`
  - Pre-commit: `npm run test`

---

### Wave 3: Calculator Core (SEQUENTIAL DEPENDENCIES)

**CRITICAL**: Wave 3 has sequential dependencies - T12 → T13 → T14 → T15. Must complete in order.

- [x] 12. Compounding Calculator Test

  **What to do**:
  - Create `src/utils/__tests__/compoundReturns.test.ts`
  - Write test for `calculateCompoundReturns(principal, years, rate, inflation)`
  - Test case: $50k principal, 30 years, 7.5% return, 2.5% inflation
  - Test edge cases: 0 years, 0% rate, negative principal (should throw)
  - Test contributions: include annual SG contributions (11.5% of salary)
  - Test tax: apply 15% contributions tax

  **Must NOT do**:
  - Do NOT skip edge case tests
  - Do NOT test implementation detail (test behavior)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO - must complete before T13
  - **Parallel Group**: Wave 3 (Sequential)
  - **Blocks**: Task 13
  - **Blocked By**: Wave 1, Task 6

  **References**:
  - `src/constants/financial.constants.ts` - Tax rates, SG rate
  - DEVELOPMENT_PLAN.md - Actuarial requirements

  **Acceptance Criteria**:
  - [ ] Test file exists for `calculateCompoundReturns`
  - [ ] Test case for 30-year projection with contributions
  - [ ] Test edge cases (0 years, 0 rate, negative principal)
  - [ ] Test includes tax deduction (15% contributions tax)
  - [ ] All tests fail initially (RED phase of TDD)

  **QA Scenarios**:
  ```
  Scenario: Tests fail (RED phase)
    Tool: Bash
    Steps:
      1. Run npm run test -- compoundReturns
      2. Assert tests fail (no implementation yet)
    Expected Result: All tests fail (RED)
    Failure Indicators: Tests pass (implementation exists early)
    Evidence: .sisyphus/evidence/task-12-red.txt
  ```

  **Commit**: NO (groups with Wave 3)

- [x] 13. Compounding Calculator Implementation

  **What to do**:
  - Create `src/utils/compoundReturns.ts`
  - Implement `calculateCompoundReturns(principal, years, rate, inflation, salary?)`
  - Include super guarantee contributions (11.5% of salary if provided)
  - Apply 15% contributions tax on contributions
  - Apply inflation adjustment to final value (2.5% default)
  - Return array of yearly balances for timeline visualization
  - Return final projected value in today's dollars
  - Use constants from `financial.constants.ts`

  **Must NOT do**:
  - Do NOT hardcode tax rates (use constants)
  - Do NOT use `any` type
  - Do NOT create Monte Carlo simulations (deterministic only)

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: Core financial calculation - accuracy critical
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO - depends on T12 tests
  - **Parallel Group**: Wave 3 (Sequential after T12)
  - **Blocks**: Task 14, 15, 19
  - **Blocked By**: Task 12

  **References**:
  - `src/constants/financial.constants.ts` - SG rate, tax rates
  - `src/utils/__tests__/compoundReturns.test.ts` - Tests to satisfy

  **Acceptance Criteria**:
  - [ ] Function accepts principal, years, rate, inflation, salary params
  - [ ] Includes 11.5% SG contributions if salary provided
  - [ ] Applies 15% contributions tax
  - [ ] Returns array of yearly balances
  - [ ] Returns today's dollar value (inflation-adjusted)
  - [ ] All tests from T12 pass (GREEN phase)

  **QA Scenarios**:
  ```
  Scenario: Tests pass (GREEN phase)
    Tool: Bash
    Steps:
      1. Run npm run test -- compoundReturns
      2. Assert all tests pass
    Expected Result: All tests pass (GREEN)
    Failure Indicators: Any test fails
    Evidence: .sisyphus/evidence/task-13-green.txt

  Scenario: Calculator accuracy
    Tool: Bash
    Steps:
      1. Test known input: principal=50000, years=30, rate=0.075, inflation=0.025, salary=80000
      2. Calculate expected rough range (should be 400k+ for contributions scenario)
      3. Assert output in reasonable range
    Expected Result: Output matches expected financial calculation
    Failure Indicators: Output wildly off from expected
    Evidence: .sisyphus/evidence/task-13-accuracy.txt
  ```

  **Commit**: NO (groups with Wave 3)

- [ ] 14. Calculator Accuracy Verification

  **What to do**:
  - Create additional test file: `src/utils/__tests__/compoundReturns.accuracy.test.ts`
  - Calculate manual expected values for edge cases
  - Compare calculator output against manual calculations
  - Test compounding frequency (annual)
  - Test contribution timing (start of year vs end)
  - Verify inflation adjustment formula
  - Test tax calculation accuracy

  **Must NOT do**:
  - Do NOT skip manual verification
  - Do NOT accept "close enough" (must match exactly)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO - depends on T13
  - **Parallel Group**: Wave 3 (Sequential after T13)
  - **Blocks**: Task 15
  - **Blocked By**: Task 13

  **References**:
  - `src/utils/compoundReturns.ts` - Implementation to verify
  - Financial formulas standard documentation

  **Acceptance Criteria**:
  - [ ] Accuracy test file exists
  - [ ] Manual calculations match calculator output
  - [ ] Edge cases verified (50k, 30yr, 7.5%, 2.5%)
  - [ ] Contribution timing documented

  **QA Scenarios**:
  ```
  Scenario: Manual calculation matches
    Tool: Bash
    Steps:
      1. Run npm run test -- compoundReturns.accuracy
      2. Assert all accuracy tests pass
    Expected Result: Calculator output matches manual calculation
    Failure Indicators: Any discrepancy > $0.01
    Evidence: .sisyphus/evidence/task-14-manual.txt
  ```

  **Commit**: NO (groups with Wave 3)

- [ ] 15. Calculator Edge Cases

  **What to do**:
  - Add edge case tests to `src/utils/__tests__/compoundReturns.test.ts`
  - Test: 0 years → should return principal only
  - Test: 0% rate → should return principal + contributions only
  - Test: Negative principal → should throw error
  - Test: Very high inflation (50%) → should still work
  - Test: Very long horizon (100 years) → should handle large numbers
  - Test: 0 salary → no contributions, only compounding
  - Ensure all edge cases pass

  **Must NOT do**:
  - Do NOT allow negative principal (throw error)
  - Do NOT crash on extreme values

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: Edge case handling - robustness critical
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO - depends on T14
  - **Parallel Group**: Wave 3 (Sequential last)
  - **Blocks**: None (end of wave)
  - **Blocked By**: Task 14

  **References**:
  - `src/utils/compoundReturns.ts` - Existing implementation

  **Acceptance Criteria**:
  - [ ] Edge case tests added
  - [ ] 0 years returns principal
  - [ ] 0% rate returns principal + contributions
  - [ ] Negative principal throws error
  - [ ] Very high inflation handled
  - [ ] Long horizon handled (no overflow)
  - [ ] All edge cases pass

  **QA Scenarios**:
  ```
  Scenario: Edge cases pass
    Tool: Bash
    Steps:
      1. Run npm run test -- compoundReturns
      2. Assert all edge case tests pass
    Expected Result: All edge cases handled correctly
    Failure Indicators: Any edge case fails
    Evidence: .sisyphus/evidence/task-15-edges.txt
  ```

  **Commit**: YES (Wave 3 complete)
  - Message: `feat(calculator): implement compounded returns calculator`
  - Files: `src/utils/compoundReturns.ts`, `src/utils/__tests__/compoundReturns*.test.ts`
  - Pre-commit: `npm run test`

---

### Wave 4: UI Components (MAXIMUM PARALLEL after Wave 3)

**CRITICAL**: Wave 4 tasks can run in parallel after Wave 3 completes. Maximize throughput.

- [ ] 16. Disclaimer Modal Test

  **What to do**:
  - Create `src/components/__tests__/DisclaimerModal.test.tsx`
  - Test that modal appears before projections are shown
  - Test that user must acknowledge to proceed
  - Test that modal cannot be permanently dismissed (per-session only)
  - Test "I understand" button functionality
  - Test "Cancel" button functionality (returns to previous page)

  **Must NOT do**:
  - Do NOT test implementation details (test user behavior)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 17
  - **Blocked By**: Wave 1

  **References**:
  - `src/components/ui/dialog.tsx` - ShadcnDialog component

  **Acceptance Criteria**:
  - [ ] Test file exists for DisclaimerModal
  - [ ] Test: Modal appears before projections
  - [ ] Test: Acknowledgment required
  - [ ] Test: No permanent dismissal
  - [ ] All tests fail initially (RED)

  **QA Scenarios**:
  ```
  Scenario: Tests fail (RED phase)
    Tool: Bash
    Steps:
      1. Run npm run test -- DisclaimerModal
      2. Assert tests fail (no implementation)
    Expected Result: All tests fail (RED)
    Failure Indicators: Tests pass prematurely
    Evidence: .sisyphus/evidence/task-16-red.txt
  ```

  **Commit**: NO (groups with Wave 4)

- [ ] 17. Disclaimer Modal Component

  **What to do**:
  - Create `src/components/DisclaimerModal.tsx`
  - Use shadcn/ui Dialog component
  - Include legal disclaimer text: "educational purposes only", "not financial advice"
  - Include "past performance not indicative of future returns"
  - Require checkbox acknowledgment OR "I understand" button click
  - Store acknowledgment in sessionStorage (clears on refresh)
  - Integrate before showing ProjectionChart or TaxCalculator
  - Styling: match existing Tailwind/pastel color scheme

  **Must NOT do**:
  - Do NOT allow permanent dismissal (localStorage)
  - Do NOT skip modal on subsequent visits within same session (use sessionStorage)
  - Do NOT use generic AI-generated legalese (use proper disclaimer)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: UI component with styling requirements
  - **Skills**: []
    - Standard React/Tailwind component

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T18, T20)
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 25 (Questionnaire analytics needs modal check)
  - **Blocked By**: Task 16, Wave 1

  **References**:
  - `src/components/ui/dialog.tsx` - ShadcnDialog component
  - `src/pages/Index.tsx:347-349` - Existing legal disclaimer text

  **Acceptance Criteria**:
  - [ ] DisclaimerModal component exists
  - [ ] Shows before any projection/calculation
  - [ ] Requires acknowledgment
  - [ ] Uses sessionStorage (not localStorage)
  - [ ] Matches existing color scheme
  - [ ] Accessible (ARIA labels)
  - [ ] All tests from T16 pass (GREEN)

  **QA Scenarios**:
  ```
  Scenario: Tests pass (GREEN phase)
    Tool: Bash
    Steps:
      1. Run npm run test -- DisclaimerModal
      2. Assert all tests pass
    Expected Result: All tests pass (GREEN)
    Failure Indicators: Any test fails
    Evidence: .sisyphus/evidence/task-17-green.txt

  Scenario: Modal appears before projections
    Tool: Playwright
    Steps:
      1. Navigate to /questionnaire
      2. Fill form and submit
      3. Assert DisclaimerModal appears before results
      4. Click "I understand"
      5. Assert projections now visible
    Expected Result: Modal blocks projections until acknowledged
    Failure Indicators: Projections shown without modal
    Evidence: .sisyphus/evidence/task-17-modal.png
  ``
  **Commit**: NO (groups with Wave 4)

- [ ] 18. ProjectionChart Test

  **What to do**:
  - Create `src/components/__tests__/ProjectionChart.test.tsx`
  - Test that component renders with chart data
  - Test that LineChart displays yearly balance progression
  - Test that xAxis shows years (1-30)
  - Test that yAxis shows balance
  - Test that inflation-adjusted line is different from nominal
  - Test that disclaimer text is displayed

  **Must NOT do**:
  - Do NOT test implementation details (test data display)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 19
  - **Blocked By**: Wave 3 (T13 must complete)

  **References**:
  - `src/components/ui/chart.tsx` - Recharts wrapper

  **Acceptance Criteria**:
  - [ ] Test file exists for ProjectionChart
  - [ ] Test: Chart renders with data
  - [ ] Test: Axes labeled correctly
  - [ ] Test: Two lines (nominal vs inflation-adjusted)
  - [ ] All tests fail initially (RED)

  **QA Scenarios**:
  ```
  Scenario: Tests fail (RED phase)
    Tool: Bash
    Steps:
      1. Run npm run test -- ProjectionChart
      2. Assert tests fail (no implementation)
    Expected Result: All tests fail (RED)
    Failure Indicators: Tests pass prematurely
    Evidence: .sisyphus/evidence/task-18-red.txt
  ```

  **Commit**: NO (groups with Wave 4)

- [ ] 19. ProjectionChart Component

  **What to do**:
  - Create `src/components/ProjectionChart.tsx`
  - Use Recharts LineChart via `src/components/ui/chart.tsx`
  - Accept props: `yearlyBalances` array from `calculateCompoundReturns`
  - Display two lines: nominal value and inflation-adjusted value
  - X-axis: Years (1-30 or user-configured)
  - Y-axis: Balance (AUD)
  - Add legend: "Projected Balance" vs "Today's Dollars"
  - Add disclaimer text below chart
  - Responsive design (mobile-friendly)
  - Match existing Tailwind/pastel color scheme

  **Must NOT do**:
  - Do NOT use raw Recharts (use shadcn wrapper)
  - Do NOT commit to specific chart library (keep Recharts abstraction)
  - Do NOT hardcode years (use length of data array)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Data visualization with styling
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T17, T20-T22)
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 26 (Results analytics)
  - **Blocked By**: Task 18, T13 (calculator)

  **References**:
  - `src/components/ui/chart.tsx` - Chart wrapper
  - `src/utils/compoundReturns.ts` - Data source
  - Recharts documentation - LineChart API

  **Acceptance Criteria**:
  - [ ] ProjectionChart component exists
  - [ ] Uses LineChart from Recharts
  - [ ] Shows nominal and inflation-adjusted lines
  - [ ] Axes labeled correctly
  - [ ] Responsive design
  - [ ] Matches color scheme
  - [ ] Disclaimer displayed
  - [ ] All tests from T18 pass (GREEN)

  **QA Scenarios**:
  ```
  Scenario: Tests pass (GREEN phase)
    Tool: Bash
    Steps:
      1. Run npm run test -- ProjectionChart
      2. Assert all tests pass
    Expected Result: All tests pass (GREEN)
    Failure Indicators: Any test fails
    Evidence: .sisyphus/evidence/task-19-green.txt

  Scenario: Chart renders with sample data
    Tool: Playwright
    Steps:
      1. Render ProjectionChart with sample yearlyBalances
      2. Assert LineChart appears in DOM
      3. Assert X-axis shows years
      4. Assert Y-axis shows balance
    Expected Result: Chart renders correctly with data
    Failure Indicators: Chart not visible in DOM
    Evidence: .sisyphus/evidence/task-19-chart.png
  ```

  **Commit**: NO (groups with Wave 4)

- [ ] 20. TaxCalculator Test

  **What to do**:
  - Create `src/components/__tests__/TaxCalculator.test.tsx`
  - Test that component renders with input fields (salary, contribution rate)
  - Test that calculations show 15% contributions tax
  - Test that total annual contributions are calculated correctly (salary × rate)
  - Test that tax amount is displayed
  - Test that net contribution is displayed
  - Test input validation (negative salary, salary > cap)

  **Must NOT do**:
  - Do NOT test implementation details

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 21
  - **Blocked By**: Wave 3 (T13), Wave 1

  **References**:
  - `src/constants/financial.constants.ts` - Tax rates

  **Acceptance Criteria**:
  - [ ] Test file exists for TaxCalculator
  - [ ] Test: Component renders
  - [ ] Test: Salary input works
  - [ ] Test: Calculations correct (15% tax)
  - [ ] Test: Validation errors shown
  - [ ] All tests fail initially (RED)

  **QA Scenarios**:
  ```
  Scenario: Tests fail (RED phase)
    Tool: Bash
    Steps:
      1. Run npm run test -- TaxCalculator
      2. Assert tests fail (no implementation)
    Expected Result: All tests fail (RED)
    Failure Indicators: Tests pass prematurely
    Evidence: .sisyphus/evidence/task-20-red.txt
  ```

  **Commit**: NO (groups with Wave 4)

- [ ] 21. TaxCalculator Component

  **What to do**:
  - Create `src/components/TaxCalculator.tsx`
  - Input fields: Annual Salary ($), Super Guarantee Rate (%) - default 11.5%
  - Display: Total Annual Contributions (salary × rate)
  - Display: Contributions Tax (15% of contributions)
  - Display: Net Contribution (contributions - tax)
  - Optional: Concessional cap warning (if close to $30,000)
  - Optional: Division 293 warning (if salary > $250,000)
  - Interactive: Update calculations as user types
  - Styling: Match existing Tailwind/pastel color scheme
  - Accessibility: Proper labels, ARIA attributes

  **Must NOT do**:
  - Do NOT use `any` type
  - Do NOT hardcode tax rates (use constants)
  - Do NOT make API calls (client-side calculation only)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Interactive UI component with styling
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T17, T19, T22)
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 32 (Performance optimization)
  - **Blocked By**: Task 20, T6 (constants), T13 (calculator)

  **References**:
  - `src/constants/financial.constants.ts` - Tax rates and caps
  - `src/components/ui/input.tsx` - Input component
  - `src/pages/Questionnaire.tsx` - Form pattern reference

  **Acceptance Criteria**:
  - [ ] TaxCalculator component exists
  - [ ] Salary input field
  - [ ] Rate input field (default 11.5%)
  - [ ] Calculations update on input
  - [ ] 15% tax displayed
  - [ ] Net contribution displayed
  - [ ] Optional: Cap warning at $30k
  - [ ] Optional: Div 293 warning at $250k salary
  - [ ] Matches color scheme
  - [ ] All tests from T20 pass (GREEN)

  **QA Scenarios**:
  ```
  Scenario: Tests pass (GREEN phase)
    Tool: Bash
    Steps:
      1. Run npm run test -- TaxCalculator
      2. Assert all tests pass
    Expected Result: All tests pass (GREEN)
    Failure Indicators: Any test fails
    Evidence: .sisyphus/evidence/task-21-green.txt

  Scenario: Calculator shows correct tax
    Tool: Playwright
    Steps:
      1. Render TaxCalculator
      2. Input salary: 80000
      3. Assert contributions show: $9200 (80000 × 11.5%)
      4. Assert tax shows: $1380 (9200 × 15%)
      5. Assert net: $7820 (9200 - 1380)
    Expected Result: Calculations correct
    Failure Indicators: Wrong numbers displayed
    Evidence: .sisyphus/evidence/task-21-calc.png
  ```

  **Commit**: NO (groups with Wave 4)

- [ ] 22. SuperFundCard Update

  **What to do**:
  - Update `src/components/SuperFundCard.tsx` to use enhanced schema
  - Display ESG rating badge (if present)
  - Display insurance availability icons (if present)
  - Display last updated date
  - Link to fund website (if available)
  - Keep existing display elements (fees, returns, suitability score)
  - Ensure backward compatibility (handle missing optional fields gracefully)

  **Must NOT do**:
  - Do NOT break existing functionality
  - Do NOT hide fields if data is missing (show "N/A" or hide gracefully)
  - Do NOT change component props signature

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: UI enhancement with backward compatibility
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 4
  - **Blocks**: Task 27 (fund card analytics)
  - **Blocked By**: Task 8, Task 10, Task 11

  **References**:
  - `src/components/SuperFundCard.tsx:1-160` - Current implementation
  - `src/data/loadFunds.ts` - New data loader

  **Acceptance Criteria**:
  - [ ] ESG rating badge displayed (if present)
  - [ ] Insurance icons displayed (if present)
  - [ ] Last updated date displayed
  - [ ] Link to fund website
  - [ ] Backward compatible (missing fields handled)
  - [ ] No TypeScript errors

  **QA Scenarios**:
  ```
  Scenario: Card displays new fields
    Tool: Playwright
    Steps:
      1. Render SuperFundCard with enhanced fund data
      2. Assert ESG badge visible (for ESG funds)
      3. Assert insurance icons visible (for funds with insurance)
      4. Assert last updated displayed
      5. Assert website link works
    Expected Result: All new fields visible
    Failure Indicators: Missing fields crash component
    Evidence: .sisyphus/evidence/task-22-card.png

  Scenario: Backward compatibility
    Tool: Bash
    Steps:
      1. Run npm run build
      2. Assert no TypeScript errors
      3. Run npm run test
      4. Assert all tests pass
    Expected Result: No breaking changes
    Failure Indicators: Build errors, test failures
    Evidence: .sisyphus/evidence/task-22-compat.txt
  ```

  **Commit**: YES (Wave 4 complete)
  - Message: `feat(ui): add financial disclaimer modal, projection chart, and tax calculator`
  - Files: `src/components/DisclaimerModal.tsx`, `src/components/ProjectionChart.tsx`, `src/components/TaxCalculator.tsx`, `src/components/SuperFundCard.tsx`, `src/components/__tests__/` tests
  - Pre-commit: `npm run test`

---

### Wave 5: Analytics + Integration (SEQUENTIAL DEPENDENCIES)

**Note**: Some Wave 5 tasks can run in parallel with Wave 4, but have cross-dependencies within the wave.

- [ ] 23. Vercel Analytics Install

  **What to do**:
  - Install `@vercel/analytics` package
  - Add `<Analytics />` component to `src/App.tsx` or `src/main.tsx`
  - Configure analytics in Vercel dashboard (document setup steps)
  - Verify analytics are tracking in development mode

  **Must NOT do**:
  - Do NOT log PII (salary, balance, age exact values)
  - Do NOT track user identification without consent

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (independency)
  - **Parallel Group**: Wave 5
  - **Blocks**: Task 24-28
  - **Blocked By**: None

  **References**:
  - Vercel Analytics documentation

  **Acceptance Criteria**:
  - [ ] `@vercel/analytics` installed
  - [ ] `<Analytics />` added to app
  - [ ] Analytics tracking in dev mode
  - [ ] No PII logged

  **QA Scenarios**:
  ```
  Scenario: Analytics package installed
    Tool: Bash
    Steps:
      1. npm list @vercel/analytics
      2. Assert package listed
    Expected Result: Package installed
    Failure Indicators: Package not found
    Evidence: .sisyphus/evidence/task-23-install.txt

  Scenario: Analytics component renders
    Tool: Bash
    Steps:
      1. Grep for "<Analytics" in App.tsx or main.tsx
      2. Assert component included
    Expected Result: Analytics component present
    Failure Indicators: Component missing
    Evidence: .sisyphus/evidence/task-23-component.txt
  ```

  **Commit**: NO (groups with Wave 5)

- [ ] 24. Analytics Event Types

  **What to do**:
  - Create `src/analytics/events.ts` file
  - Define TypeScript types for analytics events
  - Event types: `questionnaire_started`, `questionnaire_completed`, `results_viewed`, `fund_card_clicked`, `calculator_used`
  - Event payload types: age range (18-25, 26-35, etc.), balance range (<50k, 50-100k, etc.), selected funds
  - Export event tracking functions

  **Must NOT do**:
  - Do NOT include exact salary/balance values (use ranges)
  - Do NOT include user identification

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T23)
  - **Parallel Group**: Wave 5
  - **Blocks**: Task 25-28
  - **Blocked By**: Task 23

  **References**:
  - Vercel Analytics track() API

  **Acceptance Criteria**:
  - [ ] `src/analytics/events.ts` exists
  - [ ] Event types defined
  - [ ] Payload types defined (ranges, not exact values)
  - [ ] Tracking functions exported

  **QA Scenarios**:
  ```
  Scenario: Event types defined
    Tool: Bash
    Steps:
      1. Check src/analytics/events.ts exists
      2. Assert types for all 5 events
    Expected Result: All event types present
    Failure Indicators: Missing event types
    Evidence: .sisyphus/evidence/task-24-types.txt
  ```

  **Commit**: NO (groups with Wave 5)

- [ ] 25. Questionnaire Analytics

  **What to do**:
  - Add analytics tracking to `src/pages/Questionnaire.tsx`
  - Track `questionnaire_started` on form mount
  - Track `questionnaire_completed` on form submission
  - Include payload: age range, balance range, risk tolerance
  - Exclude exact salary/balance values (use ranges)

  **Must NOT do**:
  - Do NOT track exact personal values
  - Do NOT track without user interaction

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T26, T27)
  - **Parallel Group**: Wave 5
  - **Blocks**: None
  - **Blocked By**: Task 24

  **References**:
  - `src/pages/Questionnaire.tsx` - Form component
  - `src/analytics/events.ts` - Event types

  **Acceptance Criteria**:
  - [ ] Questionnaire tracks `questionnaire_started`
  - [ ] Questionnaire tracks `questionnaire_completed`
  - [ ] Payload includes ranges (not exact values)
  - [ ] No PII tracked

  **QA Scenarios**:
  ```
  Scenario: Analytics events fired
    Tool: Playwright
    Steps:
      1. Navigate to /questionnaire
      2. Assert `questionnaire_started` event tracked
      3. Fill form and submit
      4. Assert `questionnaire_completed` event tracked
      5. Check event payload for ranges (not exact values)
    Expected Result: Events tracked with range payloads
    Failure Indicators: Events missing or contain PII
    Evidence: .sisyphus/evidence/task-25-questionnaire.txt
  ```

  **Commit**: NO (groups with Wave 5)

- [ ] 26. Results Analytics

  **What to do**:
  - Add analytics tracking to `src/pages/Results.tsx`
  - Track `results_viewed` on page mount
  - Include payload: number of funds viewed, filters applied
  - Track when ProjectionChart is displayed (after disclaimer acknowledgment)

  **Must NOT do**:
  - Do NOT track PII

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T25, T27)
  - **Parallel Group**: Wave 5
  - **Blocks**: None
  - **Blocked By**: Task 24, Task 19 (chart)

  **References**:
  - `src/pages/Results.tsx` - Results page
  - `src/analytics/events.ts` - Event types

  **Acceptance Criteria**:
  - [ ] Results page tracks `results_viewed`
  - [ ] Payload includes number of funds
  - [ ] No PII tracked

  **QA Scenarios**:
  ```
  Scenario: Results analytics tracked
    Tool: Playwright
    Steps:
      1. Navigate through questionnaire to results
      2. Assert `results_viewed` event tracked
      3. Check payload for fund count
    Expected Result: Event tracked with aggregate data
    Failure Indicators: Event missing or contains PII
    Evidence: .sisyphus/evidence/task-26-results.txt
  ```

  **Commit**: NO (groups with Wave 5)

- [ ] 27. Fund Card Click Analytics

  **What to do**:
  - Add click tracking to `src/components/SuperFundCard.tsx`
  - Track `fund_card_clicked` when user clicks "Visit Fund Website" button
  - Include payload: fund ID, fund name, suitability score
  - Do NOT track PII

  **Must NOT do**:
  - Do NOT track personal information

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES (with T25, T26)
  - **Parallel Group**: Wave 5
  - **Blocks**: None
  - **Blocked By**: Task 24, Task 22 (card)

  **References**:
  - `src/components/SuperFundCard.tsx` - Card component

  **Acceptance Criteria**:
  - [ ] Fund card tracks `fund_card_clicked`
  - [ ] Payload includes fund ID and score
  - [ ] No PII tracked

  **QA Scenarios**:
  ```
  Scenario: Fund card click tracked
    Tool: Playwright
    Steps:
      1. Navigate to results page
      2. Click "Visit Fund Website" button on a card
      3. Assert `fund_card_clicked` event tracked
      4. Check payload for fund ID
    Expected Result: Click event tracked
    Failure Indicators: Event missing
    Evidence: .sisyphus/evidence/task-27-card.png
  ```

  **Commit**: NO (groups with Wave 5)

- [ ] 28. Analytics Privacy Check

  **What to do**:
  - Create test file: `src/analytics/__tests__/privacy.test.ts`
  - Test that all analytics events exclude PII
  - Test that age is logged as range (not exact value)
  - Test that balance is logged as range (not exact value)
  - Test that no user identification is tracked
  - Add JSDoc comments to all tracking functions documenting data usage

  **Must NOT do**:
  - Do NOT skip PII check

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO - final check
  - **Parallel Group**: Wave 5 (Last)
  - **Blocks**: None
  - **Blocked By**: Task 23-27

  **References**:
  - `src/analytics/events.ts` - Event definitions

  **Acceptance Criteria**:
  - [ ] Privacy test file exists
  - [ ] All events tested for PII exclusion
  - [ ] JSDoc comments added
  - [ ] All privacy tests pass

  **QA Scenarios**:
  ```
  Scenario: Privacy tests pass
    Tool: Bash
    Steps:
      1. Run npm run test -- privacy
      2. Assert all privacy tests pass
    Expected Result: No PII in any event
    Failure Indicators: PII found in events
    Evidence: .sisyphus/evidence/task-28-privacy.txt
  ```

  **Commit**: YES (Wave 5 complete)
  - Message: `feat(analytics): add vercel analytics tracking`
  - Files: `src/analytics/`, all pages with tracking
  - Pre-commit: `npm run test`

---

### Wave 6: Polish + Final QA (SEQUENTIAL OR PARALLEL)

**Note**: Wave 6 tasks can mostly run in parallel.

- [ ] 29. Input Validation Enhancement

  **What to do**:
  - Update `src/pages/Questionnaire.tsx` input validation
  - Add sensible bounds: Age 18-80, Balance $0-$10M, Salary $0-$5M
  - Add warning (not error) for Division 293 threshold (salary > $250k)
  - Add info message for preservation age (based on birth year)
  - Improve error messages to be more descriptive
  - Add input hints/tooltips

  **Must NOT do**:
  - Do NOT prevent valid inputs (just warn for edge cases)
  - Do NOT use `any` type

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 6
  - **Blocks**: None
  - **Blocked By**: Task 10 (fund data)

  **References**:
  - `src/pages/Questionnaire.tsx` - Form with validation
  - `src/constants/financial.constants.ts` - Bounds and thresholds

  **Acceptance Criteria**:
  - [ ] Age validation: 18-80
  - [ ] Balance validation: $0-$10M
  - [ ] Salary validation: $0-$5M
  - [ ] Div 293 warning at $250k salary
  - [ ] Improved error messages
  - [ ] Input hints added

  **QA Scenarios**:
  ```
  Scenario: Validation rejects invalid inputs
    Tool: Playwright
    Steps:
      1. Input age: 15
      2. Assert error message shown
      3. Input balance: -1000
      4. Assert error message shown
      5. Input salary: 10000001
      6. Assert error message shown
    Expected Result: Validation errors displayed
    Failure Indicators: Invalid inputs accepted
    Evidence: .sisyphus/evidence/task-29-validation.png

  Scenario: Div 293 warning shown
    Tool: Playwright
    Steps:
      1. Input salary: 260000
      2. Assert warning about Division 293 displayed
    Expected Result: Warning visible
    Failure Indicators: No warning for high salary
    Evidence: .sisyphus/evidence/task-29-warn.png
  ```

  **Commit**: NO (groups with Wave 6)

- [ ] 30. Responsive Design Review

  **What to do**:
  - Test all pages at 375px (mobile), 768px (tablet), 1024px (desktop)
  - Test Questionnaire form on mobile (long form)
  - Test Results page grid on mobile (stacking)
  - Test ProjectionChart on mobile (responsive)
  - Test TaxCalculator on mobile (inputs stack vertically)
  - Test DisclaimerModal on mobile (scroll if needed)
  - Fix any layout issues found

  **Must NOT do**:
  - Do NOT break desktop layout for mobile fixes
  - Do NOT use fixed pixel values (use Tailwind responsive classes)

  **Recommended Agent Profile**:
  - **Category**: `visual-engineering`
    - Reason: Responsive UI adjustments
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 6
  - **Blocks**: None
  - **Blocked By**: Task 17, T19, T21 (UI components)

  **References**:
  - `tailwind.config.ts` - Tailwind breakpoints
  - Existing responsive patterns in codebase

  **Acceptance Criteria**:
  - [ ] All pages render at 375px
  - [ ] Questionnaire form usable on mobile
  - [ ] Results grid stacks on mobile
  - [ ] ProjectionChart scales on mobile
  - [ ] TaxCalculator inputs stack on mobile
  - [ ] DisclaimerModal visible on mobile

  **QA Scenarios**:
  ```
  Scenario: Mobile layout correct
    Tool: Playwright
    Steps:
      1. Set viewport to 375px
      2. Navigate through all pages
      3. Capture screenshots
      4. Assert no horizontal scroll
      5. Assert all inputs visible
    Expected Result: Pages usable on mobile
    Failure Indicators: Horizontal scroll, hidden elements
    Evidence: .sisyphus/evidence/task-30-mobile.png

  Scenario: Tablet layout correct
    Tool: Playwright
    Steps:
      1. Set viewport to 768px
      2. Navigate through all pages
      3. Assert reasonable layout
    Expected Result: Tablet layout fluid
    Failure Indicators: Broken layouts
    Evidence: .sisyphus/evidence/task-30-tablet.png
  ```

  **Commit**: NO (groups with Wave 6)

- [ ] 31. Accessibility Audit

  **What to do**:
  - Run `npm run lint` with a11y plugins (or use axe-core)
  - Check all interactive elements have ARIA labels
  - Check color contrast ratios (WCAG AA)
  - Check keyboard navigation works
  - Check screen reader compatibility (use axe DevTools or similar)
  - Fix accessibility issues found

  **Must NOT do**:
  - Do NOT skip WCAG AA compliance
  - Do NOT use color-only indicators (add icons/text)

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 6
  - **Blocks**: None
  - **Blocked By**: Task 17, T19, T21 (UI components)

  **References**:
  - WCAG 2.1 AA guidelines
  - axe-core documentation

  **Acceptance Criteria**:
  - [ ] All interactive elements have ARIA labels
  - [ ] Color contrast ≥ 4.5:1 (WCAG AA)
  - [ ] Keyboard navigation works
  - [ ] Screen reader compatible
  - [ ] No a11y linting errors

  **QA Scenarios**:
  ```
  Scenario: A11y audit passes
    Tool: Bash
    Steps:
      1. Run a11y linting with axe-core
      2. Assert no critical or serious violations
    Expected Result: No WCAG violations
    Failure Indicators: A11y errors found
    Evidence: .sisyphus/evidence/task-31-a11y.txt

  Scenario: Keyboard navigation works
    Tool: Playwright
    Steps:
      1. Navigate questionnaire using Tab key only
      2. Assert all fields reachable
      3. Assert form submittable via Enter
    Expected Result: Full keyboard navigation
    Failure Indicators: Elements unreachable by keyboard
    Evidence: .sisyphus/evidence/task-31-kb.png
  ```

  **Commit**: NO (groups with Wave 6)

- [ ] 32. Performance Optimization

  **What to do**:
  - Profile app with React DevTools
  - Lazy load Charts (ProjectionChart) - use React.lazy
  - Lazy load TaxCalculator component
  - Optimize re-renders with React.memo where needed
  - Check bundle size (aim for <500KB initial)
  - Add loading states for lazy components

  **Must NOT do**:
  - Do NOT premature optimize without profiling
  - Do NOT break functionality for optimization

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 6
  - **Blocks**: None
  - **Blocked By**: Task 19, T21 (components to optimize)

  **References**:
  - React DevTools Profiler
  - Vite bundle analyzer

  **Acceptance Criteria**:
  - [ ] Charts lazy loaded
  - [ ] TaxCalculator lazy loaded
  - [ ] Bundle size <500KB
  - [ ] No unnecessary re-renders
  - [ ] Loading states present

  **QA Scenarios**:
  ```
  Scenario: Bundle size acceptable
    Tool: Bash
    Steps:
      1. Run npm run build
      2. Check dist/assets/*.js size
      3. Assert total <500KB
    Expected Result: Bundle size under limit
    Failure Indicators: Bundle >500KB
    Evidence: .sisyphus/evidence/task-32-bundle.txt

  Scenario: Components lazy loaded
    Tool: Playwright
    Steps:
      1. Navigate to results page
      2. Assert ProjectionChart shows loading initially
      3. Assert chart renders after delay
    Expected Result: Lazy loading works
    Failure Indicators: Chart fails to load
    Evidence: .sisyphus/evidence/task-32-lazy.png
  ```

  **Commit**: NO (groups with Wave 6)

- [ ] 33. Error Handling

  **What to do**:
  - Add error boundaries to React components
  - Add try-catch to calculator functions (return null or throw)
  - Add error states for data loading (if loadFunds fails)
  - Add user-friendly error messages
  - Add error logging (console.error for now)
  - Add fallback UI for failed components

  **Must NOT do**:
  - Do NOT swallow errors silently
  - Do NOT expose technical errors to users

  **Recommended Agent Profile**:
  - **Category**: `quick`
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: YES
  - **Parallel Group**: Wave 6
  - **Blocks**: None
  - **Blocked By**: Task 10, T13, T21 (functions/components)

  **References**:
  - React Error Boundary documentation

  **Acceptance Criteria**:
  - [ ] Error boundaries present
  - [ ] Calculator functions handle errors
  - [ ] Data loading has error state
  - [ ] User-friendly error messages
  - [ ] Errors logged to console

  **QA Scenarios**:
  ```
  Scenario: Error boundary catches errors
    Tool: Playwright
    Steps:
      1. Simulate component error
      2. Assert fallback UI shown
      3. Assert error logged to console
    Expected Result: Graceful error handling
    Failure Indicators: White screen of death
    Evidence: .sisyphus/evidence/task-33-error.png

  Scenario: Calculator handles invalid input
    Tool: Bash
    Steps:
      1. Call calculateCompoundReturns with negative principal
      2. Assert error thrown or null returned
      3. Assert error logged
    Expected Result: Calculation errors handled
    Failure Indicators: Uncaught exception
    Evidence: .sisyphus/evidence/task-33-calc.txt
  ```

  **Commit**: NO (groups with Wave 6)

- [ ] 34. Final Integration Test

  **What to do**:
  - Create comprehensive integration test suite
  - Test full user flow: Index → Questionnaire → Results
  - Test with all 5 funds loaded
  - Test projection chart displays after disclaimer
  - Test tax calculator updates on input
  - Test analytics events fire correctly
  - Test responsive design at all breakpoints
  - Capture evidence for each major flow

  **Must NOT do**:
  - Do NOT skip any major user flow
  - Do NOT assume components work in isolation

  **Recommended Agent Profile**:
  - **Category**: `deep`
    - Reason: Integration testing - comprehensive flow verification
  - **Skills**: []

  **Parallelization**:
  - **Can Run In Parallel**: NO - final integration
  - **Parallel Group**: Wave 6 (Last)
  - **Blocks**: None
  - **Blocked By**: ALL previous tasks

  **References**:
  - All previous test files
  - Playwright documentation

  **Acceptance Criteria**:
  - [ ] Full flow test passes
  - [ ] All 5 funds load correctly
  - [ ] Disclaimer modal blocks projections
  - [ ] Chart renders with data
  - [ ] Calculator updates live
  - [ ] Analytics events fire
  - [ ] Responsive at all breakpoints

  **QA Scenarios**:
  ```
  Scenario: Full user flow works
    Tool: Playwright
    Steps:
      1. Navigate to /
      2. Click "Get Started"
      3. Fill questionnaire: age=30, balance=50000, risk=medium, retirement=67
      4. Submit form
      5. Assert redirected to /results
      6. Assert disclaimer modal shown
      7. Click "I understand"
      8. Assert 5 fund cards displayed
      9. Assert projection chart visible
      10. Click fund card
      11. Assert analytics event tracked
    Expected Result: Complete user flow works
    Failure Indicators: Any step fails
    Evidence: .sisyphus/evidence/task-34-flow.png

  Scenario: Analytics tracking complete
    Tool: Playwright
    Steps:
      1. Complete full user flow
      2. Check analytics events in devtools
      3. Assert: questionnaire_started, questionnaire_completed, results_viewed, fund_card_clicked
    Expected Result: All expected analytics events tracked
    Failure Indicators: Missing events
    Evidence: .sisyphus/evidence/task-34-analytics.txt
  ```

  **Commit**: YES (Wave 6 complete)
  - Message: `polish: enhance validation, accessibility, and error handling`
  - Files: All Wave 6 files
  - Pre-commit: `npm run test && npm run build`

---

## Final Verification Wave (MANDATORY — after ALL implementation tasks)

> 4 review agents run in PARALLEL. ALL must APPROVE. Present consolidated results to user and get explicit "okay" before completing.
>
> **Do NOT auto-proceed after verification. Wait for user's explicit approval before marking work complete.**

- [ ] F1. **Plan Compliance Audit** — `oracle`
  Read the plan end-to-end. For each "Must Have": verify implementation exists (read file, curl endpoint, run command). For each "Must NOT Have": search codebase for forbidden patterns — reject with file:line if found. Check evidence files exist in .sisyphus/evidence/. Compare deliverables against plan.
  Output: `Must Have [N/N] | Must NOT Have [N/N] | Tasks [N/N] | VERDICT: APPROVE/REJECT`

- [ ] F2. **Code Quality Review** — `unspecified-high`
  Run `tsc --noEmit` + linter + `bun test`. Review all changed files for: `as any`/`@ts-ignore`, empty catches, console.log in prod, commented-out code, unused imports. Check AI slop: excessive comments, over-abstraction, generic names (data/result/item/temp).
  Output: `Build [PASS/FAIL] | Lint [PASS/FAIL] | Tests [N pass/N fail] | Files [N clean/N issues] | VERDICT`

- [ ] F3. **Real Manual QA** — `unspecified-high` (+ `playwright` skill if UI)
  Start from clean state. Execute EVERY QA scenario from EVERY task — follow exact steps, capture evidence. Test cross-task integration (features working together, not isolation). Test edge cases: empty state, invalid input, rapid actions. Save to `.sisyphus/evidence/final-qa/`.
  Output: `Scenarios [N/N pass] | Integration [N/N] | Edge Cases [N tested] | VERDICT`

- [ ] F4. **Scope Fidelity Check** — `deep`
  For each task: read "What to do", read actual diff (git log/diff). Verify 1:1 — everything in spec was built (no missing), nothing beyond spec was built (no creep). Check "Must NOT do" compliance. Detect cross-task contamination: Task N touching Task M's files. Flag unaccounted changes.
  Output: `Tasks [N/N compliant] | Contamination [CLEAN/N issues] | Unaccounted [CLEAN/N files] | VERDICT`

---

## Commit Strategy

- **1**: `feat(testing): setup vitest and testing-library infrastructure`
- **5-11**: `feat(data): add enhanced superannuation fund schema and data`
- **12-15**: `feat(calculator): implement compounded returns calculator`
- **16-17**: `feat(legal): add financial disclaimer modal`
- **18-19**: `feat(ui): add projection timeline chart`
- **20-21**: `feat(ui): add tax calculator component`
- **22**: `refactor(ui): update SuperFundCard for enhanced schema`
- **23-28**: `feat(analytics): add vercel analytics tracking`
- **29-34**: `polish: enhance validation, accessibility, and error handling`
- **F1-F4**: `test: final verification and compliance checks`

---

## Success Criteria

### Verification Commands
```bash
npm run test                          # Expected: All tests pass
npm run build                         # Expected: TypeScript compiles without errors
npm run lint                          # Expected: No linting errors
```

### Final Checklist
- [ ] All "Must Have" present (Vitest setup, Zod schema, calculators, disclaimer, charts, analytics)
- [ ] All "Must NOT Have" absent (no APRA API, no auth, no retirement income projections)
- [ ] All tests pass (`npm run test`)
- [ ] TypeScript compiles without errors
- [ ] No console errors on page load
- [ ] Disclaimer shows before projections
- [ ] 5 production-quality funds with enhanced schema
- [ ] Tax calculator shows accurate calculations
- [ ] Vercel Analytics tracks events