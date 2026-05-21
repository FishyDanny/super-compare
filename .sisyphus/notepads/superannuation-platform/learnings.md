# Superannuation Platform - Learnings

## Vitest Test Setup (2025-04-01)

### Configuration
- Vitest 4.1.2 with jsdom environment
- Globals enabled in vitest.config.ts (no need to import describe, it, expect)
- Setup file: `src/test/setup.ts` imports `@testing-library/jest-dom`
- Tests must use Vitest globals (import from 'vitest') not Jest globals

### Test Results
- Test command: `npm run test` - runs Vitest in watch mode
- Tests pass: 2 tests in 1 file (basic assertion + jest-dom matcher test)
- Test location: `src/__tests__/setup.test.ts`

### Key Files Created
- `src/__tests__/setup.test.ts` - smoke test verifying setup works

## App Component Testing (2025-04-01)

### Required Test Setup for Browser APIs
- `matchMedia` mock required for Sonner/Toaster components in jsdom
- Added to `src/test/setup.ts` with full MediaQueryList interface

### Router Testing Pattern
- App uses BrowserRouter internally - don't wrap with MemoryRouter
- Direct render of App is sufficient for smoke/integration tests
- Default route "/" renders Index page correctly

### Test File Extension
- React/JSX test files must use `.tsx` extension, not `.ts`

### Final Test Results
- Test command: `npm run test -- --run` - single run mode
- Test files: 2 passed
- Tests: 4 passed total
- Test locations: `src/__tests__/setup.test.ts`, `src/__tests__/app.test.tsx`
## Zod Schema Development (2025-04-01)

### Schema Structure
- Zod 3.25.76 installed and working
- Comprehensive schema for SuperFund validation created at `src/schemas/superFund.schema.ts`
- Export pattern: `export type SuperFund = z.infer<typeof SuperFundSchema>`

### Australian-Specific Validations
- ABN (Australian Business Number): 11-digit format validated with regex `/^\d{11}$/`
- USI (Unique Superannuation Identifier): Format `XX-XXX-XXX` with extensions validated with regex `/^\d{2}-\d{3}-\d{3}[\d-]{0,5}$/`
- ESG rating: 0-100 scale for environmental/social/governance scores

### Multi-Tier Fee Structure
- Standard fees: `{ admin, investment, total }` all non-negative numbers
- Tiered fees: Array of tier objects with `minBalance`, `maxBalance`, `adminFee`, `investmentFee`, `totalFee`
- Refinement pattern: `schema.refineine()` to ensure at least one fee structure exists

### Test Coverage
- 41 tests passing covering all validation scenarios
- Tests location: `src/schemas/__tests__/superFund.schema.test.ts`
- Pattern: Test valid data, required fields, format validation, enum validation, refinements

### Validation Patterns Used
- `z.enum()` for risk profiles: Conservative, Balanced, Growth, High Growth
- `z.string().regex()` for ABN/USI format validation
- `z.number().min().max()` for range validation (ESG ratings 0-100)
- `z.string().datetime().or(z.date())` for flexible date handling
- `z.string().url()` for website URLs
- `z.array().min(1)` for non-empty arrays
- `.refineine()` for business logic validation (at least one fee structure)

## Data Validation Utility (2025-04-01)

### Utility Functions Created
- `validateSuperFund(data: unknown): SuperFund` - validates single fund, throws `DataValidationError`
- `validateSuperFundsArray(data: unknown[]): SuperFund[]` - validates array, skips invalid items with warnings

### Error Handling Pattern
- Custom `DataValidationError` class wraps ZodError with descriptive messages
- Validation errors formatted as multi-line string with path info: `  - path.to.field: message`
- Array validation logs warnings via `console.warn` with index and error details

### TypeScript Strictness
- No `any` types - uses `unknown` for untrusted input
- Returns strongly typed `SuperFund` from Zod schema inference
- ZodError["errors"] type used for validation errors array

 ### Test Coverage
 - 21 tests covering valid/invalid data, error messages, type inference
 - Mocks `console.warn` for array validation tests
 - Tests descriptive error messages with regex patterns
 - Tests skipped items and empty arrays

## Fund Data Files (2026-04-01)

### Real Fund Data Research
- **AustralianSuper**: ABN 65 714 394 898, USI 65-714-394-898
- **Hostplus**: ABN 68 657 495 890, USI 68-657-495-890
- **REST Super**: ABN 62 653 671 394, USI 62-653-671-394
- **Aware Super**: ABN 53 226 460 365, USI 53-226-460-365
- **UniSuper**: ABN 91 385 943 850, USI 91-385-943-850

### Data Sources
- Official fund websites (australiansuper.com, hostplus.com.au, rest.com.au, aware.com.au, unisuper.com.au)
- Annual reports and performance data
- APRA statistics for validation

### USI/SPIN Format Clarification
- SPIN format (`STA0100AU`) is NOT the same as USI
- USI must match regex pattern: `/^\d{2}-\d{3}-\d{3}[\d-]{0,5}$/`
- Format should be `XX-XXX-XXX-XXX` derived from ABN (11 digits with hyphens)
- Example: ABN `65714394898` â†’ USI `65-714-394-898`

### Performance Data Notes
- 1-year, 3-year, 5-year returns based on published fund reports
- Returns vary by investment option (used Balanced/Growth options)
- Fees include admin fee ($), investment fee (%), total fee (%)

### Test Coverage for Fund Data
- 21 tests for fund data validation
- Tests for required fields, ABN/USI format, asset allocation totals
- Tests for ESG rating range (0-100)
- Tests for `lastUpdated` recency (within 30 days)
- All 5 funds pass `validateSuperFund()` validation

## Suitability Calculation (2025-04-01)

### Scoring Algorithm
- Baseline score: 100 points maximum across 4 components:
  - Risk profile matching: 40 points
  - Fees score: 30 points (lower fees = higher score)
  - Returns score: 20 points (5-year performance)
  - Minimum balance: 10 points (if user meets fund minimum)
- Optional bonuses added AFTER baseline:
  - ESG rating: 0-15 points (when `ethicalInvesting=true`)
  - Insurance coverage: 5-10 points (when `insuranceNeeded=true`)
- Total score capped at 100 points

### ESG Bonus Calculation
- Formula: `(esgRating / 100) * 15` rounded to nearest integer
- Maximum bonus: 15 points for ESG rating of 100
- Applied only when `profile.ethicalInvesting === true`
- Skipped if fund has no `esgRating` field

### Insurance Bonus Calculation
- Tiered based on coverage completeness:
  - Full coverage (death + TPD + income protection): 10 points
  - Partial coverage (death OR TPD): 7 points
  - Basic insurance available: 5 points
- Applied only when `profile.insuranceNeeded === true`
- Skipped if fund has no `insuranceDetails` field

### Tiered Fee Handling
- Funds may have `tieredFees[]` instead of flat `fees` object
- Selects appropriate tier based on `profile.currentBalance`
- Falls back to first tier if balance below all tiers
- Default to high fee score if no fee information available

### Test Coverage
- 16 tests for calculateSuitability function
- Tests baseline scoring, ESG bonus, insurance bonus
- Tests tiered fees selection
- Tests score capping at 100
- Tests combined bonuses

## Data Loader Functions (2026-04-01)

### Utility Functions Created
- `loadFunds(): SuperFund[]` - loads all 5 funds, validates each, skips invalid with console.warn
- `getFundById(id: string): SuperFund | undefined` - retrieves fund by ID
- `searchFunds(query: string): SuperFund[]` - case-insensitive search by fundName

### Implementation Pattern
- Imports from `./funds` barrel file (5 fund JSON files)
- Validates each fund with `validateSuperFund()` from Task 7
- Invalid funds skipped with warning (never returned)
- JSDoc comments required for public API functions

### Test Coverage
- 10 tests for all three functions
- Tests for valid/invalid IDs, case-insensitive search, empty results
- Tests fund properties validation after load
- Tests console.warn not called for valid funds

## FAQ Page (Task 9 - 2026-05-21)

### File Created
- src/pages/FAQ.tsx - 125 lines, 3 sections, 10 Q&A items

### Implementation Pattern
- Follows About.tsx layout pattern: Navbar + container with section structure
- Uses shadcn Accordion with 	ype=\"single\" collapsible for collapsing behaviour
- Each Accordion section gets its own <Accordion> instance for independent collapse groups
- Section comments ({/* Getting Started */} etc.) match existing codebase convention from About.tsx
- Contact CTA uses 	ext-secondary class matching Navbar's link colour scheme
- Router import already existed in App.tsx (line 12: import FAQ from \"./pages/FAQ\", line 30: <Route path=\"/faq\" element={<FAQ />} />)

### Verification
- Zero type errors via 
px tsc --noEmit
- Zero LSP diagnostics
- No new dependencies required

## Compound Returns Edge Case Tests (Task 15 - 2026-05-21)

### Tests Added to compoundReturns.test.ts (4 new, 35 total)
- **Very high inflation (50%)**: Calculator handles extreme inflation without NaN/Infinity. Inflation-adjusted values heavily eroded (below 5% of nominal at year 10) but remain valid finite numbers.
- **100-year horizon**: No JavaScript number overflow to Infinity. 7.5% rate over 100 years on $50k principal produces ~$69M — comfortably within JS number range. All yearly entries verify `Number.isFinite()`.
- **Zero salary (explicit)**: `salary: 0` results in $0 contributions and $0 tax. Balance grows from pure compound interest on principal only.
- **Undefined salary (default)**: Omitting salary produces same behaviour as explicit 0 — no contributions. Default destructuring `salary = 0` works correctly.

### Test Patterns Used
- `Number.isFinite()` for overflow detection rather than checking for Infinity directly — catches both Infinity and NaN
- `toBeCloseTo(expected, 2)` for mathematical precision checks (cents accuracy)
- `expect.any(Number)` + structural assertions follow existing file conventions

### Test Count
- Main test file: 19 tests (15 original + 4 new)
- Accuracy test file: 16 tests
- Total compoundReturns: 35 tests, all passing
