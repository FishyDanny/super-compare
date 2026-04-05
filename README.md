# Super Compare

> Australian superannuation comparison platform helping 18-35 year olds understand and compare their super fund options.

[![React](https://img.shields.io/badge/React-18.3-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-5.4-646CFF?logo=vite&logoColor=white)](https://vitejs.dev/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

## Why This Exists

Superannuation is Australia's mandatory retirement savings system, yet many young Australians struggle to choose the right fund. Super Compare consolidates complex financial data from ASIC, APRA, and ATO sources into an accessible, educational platform. It helps users understand fees, returns, risk profiles, and tax implications without requiring financial expertise.

**Note:** This is an educational tool. It does not constitute financial advice.

---

## Features

- **Fund Comparison**: Compare 5 major Australian super funds (AustralianSuper, Hostplus, REST, Aware Super, UniSuper)
- **Personalized Scoring**: Suitability algorithm matches funds to user's risk profile, age, and preferences
- **Compound Interest Projections**: Visual timeline of projected retirement savings with inflation adjustment
- **Tax Calculator**: Interactive breakdown of 15% contributions tax on superannuation contributions
- **Mobile-First Design**: Fully responsive interface optimized for mobile devices
- **Accessibility-First**: WCAG 2.1 AA compliant with screen reader support and keyboard navigation
- **No Account Required**: Session storage ensures privacy without requiring user registration

---

## Tech Stack

| Technology | Purpose |
|------------|---------|
| **React 18.3** | UI framework with concurrent features |
| **TypeScript 5.8** | Strict mode for type safety |
| **Vite 5.4** | Build tool and dev server |
| **shadcn/ui** | Accessible UI component library |
| **Tailwind CSS** | Utility-first styling |
| **Recharts** | Data visualizations and charts |
| **Zod** | Schema validation for all inputs |
| **React Router 6** | Client-side routing |
| **Vitest** | Test runner and coverage |
| **React Testing Library** | Component testing utilities |

---

## Architecture

### Component Hierarchy

```
App (Root)
├── DisclaimerModal (first-time user agreement)
├── Router
│   ├── Index (landing page)
│   ├── Questionnaire (user profile input)
│   │   └── Form components (age, salary, risk profile)
│   ├── Results (fund recommendations)
│   │   ├── SuperFundCard (fund details)
│   │   └── ProjectionChart (visual timeline)
│   └── NotFound (404 handler)
└── Toaster (notification system)
```

### Key Design Decisions

1. **No Barrel Exports**: Direct imports only (`import { foo } from './utils/dataValidation'`), preserving tree-shaking and transparent dependency graphs
2. **Zod-First Validation**: All form inputs and financial calculations validated through Zod schemas with type inference
3. **Dedicated Constants Module**: Financial rates centralized in `financial.constants.ts` with no magic numbers in calculations
4. **Test Coverage Requirements**: 80%+ coverage on utils/services, 70%+ on components
5. **Session Storage**: User profiles stored client-side to eliminate need for authentication and backend

### Directory Structure

```
src/
├── components/              # UI components (PascalCase)
│   ├── ui/                  # shadcn/ui primitives
│   └── SuperFundCard.tsx
├── pages/                   # Route components
│   ├── Index.tsx
│   ├── Questionnaire.tsx
│   └── Results.tsx
├── data/                    # Fund data and calculations
│   ├── funds/               # Per-fund data files
│   ├── loadFunds.ts         # Fund loader
│   └── superFunds.ts        # Type definitions
├── utils/                   # Business logic
│   ├── compoundReturns.ts   # Interest calculator
│   └── dataValidation.ts    # Validation utilities
├── schemas/                 # Zod validation schemas
│   └── superFund.schema.ts
├── constants/               # App-wide constants
│   └── financial.constants.ts
├── hooks/                   # Custom React hooks
└── lib/                     # Helper libraries
    └── utils.ts             # shadcn/ui utilities
```

### Data Flow

```
User Input → Questionnaire → Zod Validation → sessionStorage →
Results Page → Suitability Algorithm → Ranked Fund Recommendations
```

**Detailed Flow:**

1. **Landing (Index)**: User sees disclaimer modal (if first visit) → CTA buttons
2. **Questionnaire**: User inputs age, salary, risk tolerance → Zod validates → Store in sessionStorage
3. **Results**: Load profile from sessionStorage → Calculate suitability scores → Render ranked funds → Display projections
4. **Navigation**: React Router handles client-side routing → 404 fallback for unknown routes

---

## Getting Started

### Prerequisites

- **Node.js 18+** (20+ recommended)
- **npm 9+** or **pnpm 8+**

### Installation

```bash
# Clone the repository
git clone <repo-url>
cd super-compare

# Install dependencies
npm install
```

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

The dev server runs at `http://localhost:5173` with hot module replacement.

---

## Testing

```bash
# Run tests once
npm run test

# Run tests in watch mode
npm run test:watch

# Generate coverage report
npm run test:coverage

# Run tests with UI
npm run test:ui
```

### Test Suite

- **9 test files**
- **139 tests passing**
- **Coverage targets**: Utils/services >80%, Components >70%

### Test Coverage

| Module | Coverage |
|--------|----------|
| Compound Returns Calculator | 22 tests |
| Data Validation Utilities | 15 tests |
| Suitability Calculation | 18 tests |
| Fund Data Loading | 12 tests |
| Zod Schema Validation | 19 tests |
| Financial Constants | 8 tests |
| Integration Tests | 45 tests |

### Testing Philosophy

We test business logic, not UI components:
- **Test**: Utility functions, data transformations, calculations
- **Test**: Zod schema validation and type inference
- **Don't Test**: UI components (MVP phase), third-party libraries

---

## Deployment

### Vercel (Recommended)

**Automatic Deployment:**

1. Push changes to GitHub
2. Import repository in [Vercel Dashboard](https://vercel.com/new)
3. Vercel auto-detects Vite framework
4. Deploy on every push to `main`

**Manual Deployment:**

```bash
# Install Vercel CLI
npm i -g vercel

# Login to Vercel
vercel login

# Deploy to preview environment
vercel

# Deploy to production
vercel --prod
```

### Other Platforms

**Netlify:**

```bash
# Build command
npm run build

# Publish directory
dist
```

**GitHub Pages:**

```bash
# Install gh-pages
npm install --save-dev gh-pages

# Add to package.json scripts
"deploy": "gh-pages -d dist"

# Build and deploy
npm run build && npm run deploy
```

### Build Configuration

| Setting | Value |
|---------|-------|
| Framework Preset | Vite |
| Build Command | `npm run build` |
| Output Directory | `dist` |
| Install Command | `npm install` |
| Node.js Version | 18.x or 20.x |

### Environment Variables

**None required** — this is a fully client-side application using session storage.

---

## Contributing

### Code Standards

- **TypeScript strict mode** enabled
- **ESLint + Prettier** for code formatting
- **Conventional commits** for commit messages
- **PR reviews required** before merging

### Testing Requirements

- All new code must include tests
- Maintain >80% coverage for utils/services
- Maintain >70% coverage for components
- All tests must pass before merge

### Development Workflow

1. **SCHEMA** → Define/update Zod schemas in `src/schemas/`
2. **DATA** → Add/update constants in `src/constants/`
3. **LOGIC** → Implement calculations in `src/utils/`
4. **UI** → Build components in `src/components/`
5. **PAGES** → Create/update pages in `src/pages/`
6. **TEST** → Write tests for utility logic
7. **LINT** → Run `npm run lint` before submitting

### Code Review Checklist

- [ ] No `any` types (use `unknown` or proper interfaces)
- [ ] All form inputs validated with Zod
- [ ] No magic numbers (use constants)
- [ ] No barrel exports (`index.ts` re-exports)
- [ ] Business logic in utils, not components
- [ ] Tests for utility functions
- [ ] No commented-out code
- [ ] Lint passes with no errors

---

## Data Sources

This platform aggregates publicly available data from:

- **ASIC**: Australian Securities and Investments Commission fund disclosure requirements
- **APRA**: Australian Prudential Regulation Authority performance benchmarking data
- **ATO**: Australian Taxation Office tax rates and thresholds

---

## License

MIT © [Danny Smith](https://github.com/dannysmith)

---

## Acknowledgments

- **shadcn/ui** for accessible, composable UI components
- **Recharts** for beautiful data visualizations
- **Vite** for lightning-fast development experience
- **Zod** for runtime type safety

---

## Disclaimer

**This is an educational tool only.** It does not constitute financial advice. Always consult a licensed financial adviser before making decisions about your superannuation. Fund data is for comparison purposes and may not reflect current rates.