# First Job Toolkit — In-Hand Salary Calculator

A small, growable React app for people about to take (or evaluating) a job in India —
starting with a live CTC to in-hand salary calculator, structured so more tools
(gratuity, HRA exemption, notice period buyout, etc.) can be added as new pages
without a rewrite.

## Run locally

npm install
npm run dev

## Build for production

npm run build

Outputs to dist/ — this is what you deploy.

## Deploy (Vercel — free)

1. Push this folder to a GitHub repo
2. Go to vercel.com -> New Project -> import the repo
3. Framework preset: Vite (auto-detected). No env vars needed.
4. Deploy — you'll get a live URL in about a minute

## Project structure

src/
  lib/salaryEngine.js         <- all tax/PF math lives here, pure functions, no UI
  components/                 <- PayslipCard (the output), Field (input wrapper)
  pages/SalaryCalculator.jsx  <- the current tool
  App.jsx                     <- router shell — add new <Route> entries here for new tools

## Numbers this uses (FY 2025-26 / FY 2026-27, unchanged under Budget 2026)

- New regime slabs: 0-4L nil, 4-8L 5%, 8-12L 10%, 12-16L 15%, 16-20L 20%, 20-24L 25%, >24L 30%
- Standard deduction: Rs 75,000
- Section 87A rebate: up to Rs 60,000 for taxable income <= Rs 12L (new regime)
- 4% health & education cess
- Old regime: 2.5L exempt, 2.5-5L 5%, 5-10L 20%, >10L 30%, rebate up to Rs 12,500 for taxable income <= Rs 5L

## Known simplifications for v1 (worth fixing before wide launch)

- No HRA/LTA/other exemption modeling under old regime beyond a flat 80C input
- Marginal relief near surcharge thresholds isn't modeled (only matters above ~Rs 50L income)
- Professional tax defaults to a flat Rs 200/month — actual amount varies by state
