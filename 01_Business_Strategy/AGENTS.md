# Agentic Guidelines

> Instructions for AI coding assistants (Gemini, Claude, Cursor, etc.) working on Super Compare.

---

## Project Overview

**Super Compare** is an Australian superannuation comparison platform designed to educate young Australians (ages 18-35) about their superannuation options.

### Target Audience
- Young Australians aged 18-35
- Users unfamiliar with financial jargon
- People starting their first job or considering fund switching

### Key Features
- Compare 5 major Australian super funds (AustralianSuper, Hostplus, REST, Aware Super, UniSuper)
- Interactive tax calculator showing 15% contributions tax
- Compound interest projections with inflation adjustment
- Visual timeline of projected retirement savings
- Fund suitability scoring based on risk profile, fees, and returns

### Data Sources
- **ASIC**: Fund disclosure requirements
- **APRA**: Performance benchmarking data
- **ATO**: Tax rates and thresholds

---

## Architecture Decisions

### No Barrel Exports
- **DO NOT** create `index.ts` files that re-export from other files
- Import directly from source files: `import { foo } from './utils/dataValidation'`
- **Why?** Barrel exports break tree-shaking and make dependency graphs opaque

### Zod for Everything
- All form inputs validated with Zod schemas
- All financial calculations receive Zod-validated data
- Type inference from schemas: `type FormData = z.infer<typeof FormSchema>`

### Constants in Dedicated Modules
- Financial rates → `src/constants/financial.constants.ts`
- No magic numbers in calculations
- UPPER_SNAKE_CASE for constant names

### Tests for Services/Utils
- Test business logic, not UI components
- Use Vitest with `@testing-library/react`
- Coverage target: 80%+ on utils/services

---

## Key Directories

```
src/
├── components/          # UI components (PascalCase files)
│   ├── ui/              # shadcn-ui primitives
│   └── SuperFundCard.tsx
├── pages/               # Route components (React Router)
│   ├── Index.tsx
│   ├── Questionnaire.tsx
│   └── Results.tsx
├── data/                # Fund data and calculations
│   ├── funds/           # Per-fund data files
│   ├── loadFunds.ts     # Fund loader
│   └── superFunds.ts    # Fund type definitions
├── utils/               # Utility functions
│   ├── compoundReturns.ts
│   └── dataValidation.ts
├── schemas/             # Zod validation schemas
│   └── superFund.schema.ts
├── constants/           # App-wide constants
│   └── financial.constants.ts
├── hooks/               # Custom React hooks
└── lib/                 # Helper libraries
    └── utils.ts         # shadcn-ui helpers
```

---

## The Golden Rules

1. **No `any` types.** Use `unknown` or define proper TypeScript interfaces.
2. **Zod for all validation.** Never trust user input without schema validation.
3. **Constants over magic numbers.** All rates/percentages go in `financial.constants.ts`.
4. **No barrel exports.** Direct imports only.
5. **Test utilities and calculations.** Coverage on business logic, not UI.

---

## Development Commands

| Command              | Usage                    | Description                          |
| :------------------- | :----------------------- | :----------------------------------- |
| `npm run dev`        | Start dev server         | Vite development server (hot reload) |
| `npm run build`      | Production build         | Vite production build                |
| `npm run preview`    | Preview production build | Test production build locally        |
| `npm run test`       | Run tests                | Vitest test suite                    |
| `npm run test:watch` | Watch mode               | Run tests on file changes            |
| `npm run test:coverage` | Coverage report      | Generate coverage report             |
| `npm run lint`       | ESLint check             | Lint all TypeScript/TSX files       |

---

## Code Style

### File Naming
- **Components**: PascalCase (e.g., `SuperFundCard.tsx`)
- **Utilities**: camelCase (e.g., `compoundReturns.ts`)
- **Constants**: camelCase module (e.g., `financial.constants.ts`)
- **Schemas**: camelCase (e.g., `superFund.schema.ts`)
- **Tests**: `__tests__/` directory, mirror source structure

### Conventions
- **Constants**: UPPER_SNAKE_CASE (e.g., `DEFAULT_SUPER_RATE`, `CONTRIBUTIONS_TAX`)
- **Functions**: camelCase (e.g., `calculateCompoundReturns`)
- **Components**: PascalCase (e.g., `Results`, `Questionnaire`)

### Import Order
1. Built-in modules (React, etc.)
2. External packages (shadcn, recharts, etc.)
3. Internal modules (components, utils, etc.)

```typescript
// 1. Built-in
import { useState } from 'react';

// 2. External
import { Card } from '@/components/ui/card';
import { z } from 'zod';

// 3. Internal
import { calculateCompoundReturns } from '@/utils/compoundReturns';
import { DEFAULT_SUPER_RATE } from '@/constants/financial.constants';
```

---

## Key Files to Read

Before making changes, understand these core files:

| File | Purpose |
| :--- | :------ |
| `src/constants/financial.constants.ts` | Australian financial rates (Super Guarantee, tax rates, inflation) |
| `src/schemas/superFund.schema.ts` | Zod validation schemas for fund data and forms |
| `src/utils/compoundReturns.ts` | Compound interest calculator with inflation adjustment |
| `src/utils/dataValidation.ts` | Data validation utilities |
| `src/data/superFunds.ts` | Super fund type definitions |
| `src/data/loadFunds.ts` | Fund data loader |

---

## Workflow for Feature Implementation

```
1. SCHEMA   → Define/update Zod schemas in src/schemas/
2. DATA     → Add/update constants in src/constants/ (if financial)
3. LOGIC    → Implement calculations in src/utils/
4. UI       → Build components in src/components/
5. PAGES    → Create/update page in src/pages/
6. TEST     → Write tests for utility logic
7. LINT     → Run `npm run lint` before marking complete
```

---

## Code Review Checklist

Before submitting any change, verify:

- [ ] No `any` types anywhere
- [ ] All form inputs validated with Zod
- [ ] No magic numbers (use constants)
- [ ] No barrel exports (`index.ts` re-exports)
- [ ] Business logic in utils, not components
- [ ] Tests for utility functions
- [ ] No commented-out code
- [ ] Lint passes (`npm run lint`)

---

## Testing Standards

### What to Test
- **✅ Test:** Utility functions (calculations, validation)
- **✅ Test:** Data transformations
- **✅ Test:** Business logic
- **❌ Don't Test:** UI components (MVP phase)
- **❌ Don't Test:** Third-party libraries

### Test Structure
```typescript
describe('calculateCompoundReturns', () => {
  it('should calculate compound interest correctly', () => {
    // Arrange
    const principal = 10000;
    const rate = 0.075;
    const years = 30;
    
    // Act
    const result = calculateCompoundReturns(principal, rate, years);
    
    // Assert
    expect(result).toBeGreaterThan(principal);
    expect(result).toMatchSnapshot();
  });
});
```

---

## When in Doubt

- Ask the developer before making architectural decisions.
- Prefer clarity over cleverness.
- If a pattern isn't documented here, follow the existing codebase conventions.
- Read the key files listed above before making changes.