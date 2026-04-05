# DEVELOPMENT_PLAN.md
**Project Name:** Stripey Canvas (SuperChoice Educator)
**Focus:** Superannuation Life-Cycle Education Platform

---

## 1. Purpose & Vision
The purpose of this project is to demystify complex Australian Superannuation options. Financial literacy is severely lacking amongst 18-35-year-olds; this platform operates as a modern, friendly educational hub to visually summarize fund performance, ethical ESG policies, and fee structures. The vision is to empower young earners with algorithmic visualizations of their compounded wealth limits.

## 2. UNSW Course Foundation
*   **ACTL3191 / ACTL3192 (Superannuation & Lifecycle):** Directly fulfills the requirements regarding retirement benefit economics, longevity risks, tax regulations, and the structure of the overall Australian Superannuation industry.
*   **COMP6080 (Web Front-End Programming):** Utilizes Vite, React, Shadcn, and Tailwind CSS to prove comprehensive competency in building visually engaging, accessible, components and responsive layouts.
*   **COMM1140 (Financial Management):** Integrates baseline financial reporting, cash flow mechanics, and how funds allocate organizational resources.

## 3. Core Topics & Technical Concerns
*   **Topic 1: API Third-Party Integration:** Fetching live or historically accurate performance statistics of real-life super funds (e.g., AustralianSuper, Hostplus) via APRA APIs.
*   **Topic 2: Component Modularity:** Utilizing Shadcn-ui correctly to ensure the code remains DRY (Don't Repeat Yourself) while heavily styling data comparison tables.
*   **Concern: Data Accuracy & Liability:** As an educational tool, presenting slightly inaccurate compounded return predictions crosses into dangerous 'financial advice' territory legally. Must enforce strict disclaimer UI/UX logic.

## 4. Final Product Blueprint
A bright, pastel-colored, clean Next.js/Vite Web-App. The landing page allows a user to input their age, salary, and current super balance. The platform then visualizes a beautiful timeline comparing "High Growth" vs "Balanced" ESG funds side-by-side using interactive donut charts and progress bars. Users can click into specific funds to read 'demystified' summaries of their Product Disclosure Statements.

## 5. Monetization Strategy
*   **B2B Referral Fees (Affiliate):** Partnering with ethical, millennial-focused Super Funds (e.g., Future Super, Verve) to offer affiliate sign-up links if users decide to switch funds via our platform.
*   **White-Label Corporate API:** Selling the UI components and comparison calculator logic to major Australian banks to embed within their own generic mobile banking applications.

## 6. Implementation Plan & Next Steps
1.  **Data Curation:** Map out an accurate simulated JSON payload representing 5 major Superannuation funds and their multi-tier fee structures.
2.  **Actuarial Compounding Calculator:** Build a generic Typescript function `calculateCompoundedReturns()` factoring in 11.5% super guarantee limits, tax offsets, and inflation.
3.  **UI Data Mapping:** Feed the calculator JSON endpoints into standard Recharts or Victory charting libraries inside the React application.

## 7. Tasks to be Done
- [ ] Replace hardcoded MVP data with a scalable JSON schema of actual Super Funds.
- [ ] Build the interactive `Tax Calculator Component`.
- [ ] Setup Vercel analytics to track user engagement on the comparison funnels.
