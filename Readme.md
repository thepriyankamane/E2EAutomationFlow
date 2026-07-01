# E2E Automation Workflow

A Playwright + TypeScript end-to-end test suite for the Sauce Demo frontend and Reqres API backend.

---

## Overview

This repository contains an implemented Playwright test automation project.
It validates Sauce Demo frontend flows using Page Object Model classes and exercises Reqres API endpoints using a reusable API client.

**Target frontend:** https://www.saucedemo.com
**Target backend API:** https://reqres.in

---

## Tech Stack

- Playwright Test
- TypeScript
- Page Object Model (POM)
- API tests with Playwright `request`
- `dotenv` for optional environment configuration

---

## Prerequisites

- Node.js >= 18
- npm

---

## Setup

Install dependencies:

```bash
npm install
```

Install Playwright browsers if needed:

```bash
npx playwright install
```

---

## Running Tests

Run the full test suite:

```bash
npm test
```

Run Chromium only:

```bash
npm run test:chromium
```

Run frontend tests only:

```bash
npx playwright test tests/frontend/
```

Run backend tests only:

```bash
npx playwright test tests/backend/
```

Run type checking:

```bash
npm run typecheck
```

View the HTML report after a test run:

```bash
npx playwright show-report
```

---

## Environment

The Playwright config loads environment variables from `.github/.env.local`.
This file currently includes `REQRES_API_KEY` for the Reqres API client.

If you need to override values, use `.github/.env.local` or set environment variables before running tests.

---

## Project Structure

```
.
├── .github/
│   └── .env.local             # Optional environment values loaded by playwright.config.ts
├── .vscode/
│   └── mcp.json               # Optional Playwright MCP server configuration
├── fixtures/
│   └── pageFixtures.ts        # Custom fixtures that expose page objects
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── reports/
│   └── healing-summary.md     # Validation/healing summary artifact
├── testcases/
│   └── manual-test-cases.csv  # Manual test cases used for reference
├── tests/
│   ├── backend/
│   │   └── reqres.spec.ts
│   └── frontend/
│       └── saucedemo.spec.ts
├── utils/
│   └── ReqresApiClient.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── Readme.md
```

---

## What Is Implemented

- Frontend POM tests for Sauce Demo login, logout, session behavior, cart, sorting, and checkout.
- Backend Reqres API tests for login, registration, user lookup, and lifecycle scenarios.
- Shared fixtures to inject page objects into tests.
- API client wrapper in `utils/ReqresApiClient.ts`.
- Browser configuration for Chromium, Firefox, and WebKit in `playwright.config.ts`.
- HTML reporting, screenshots on failure, and trace collection on first retry.

---

## Notes

- The backend test suite uses `reqres.in`, which is a demo API with limited auth enforcement. Some endpoints may return `200` even when authorization is not present.
- The repository includes a reference CSV of manual test cases, but the actual automated suite is implemented in the `tests/` folder.
- The `.vscode/mcp.json` file exists for optional MCP tooling; it is not required to run the suite with `npm test`.

---

## Scripts

- `npm test` — run the full Playwright suite
- `npm run test:chromium` — run only Chromium tests
- `npm run typecheck` — run TypeScript type checking

---

## Contact

If you want to extend this project, add new Page Object classes under `pages/`, expand API coverage in `tests/backend/`, and keep fixtures in `fixtures/pageFixtures.ts`.

### Run Playwright tests directly

```bash
# All tests
npx playwright test

# Frontend only
npx playwright test tests/frontend/

# Backend only
npx playwright test tests/backend/

# Headed mode (see browser)
npx playwright test --headed

# View HTML report
npx playwright show-report
```

---

## Folder Structure

```
.
├── .github/
│   └── .env.local             # Optional environment values loaded by playwright.config.ts
├── .vscode/
│   └── mcp.json               # Optional Playwright MCP server configuration
├── fixtures/
│   └── pageFixtures.ts        # Custom fixtures that expose page objects
├── pages/
│   ├── CartPage.ts
│   ├── CheckoutPage.ts
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── reports/
│   └── healing-summary.md     # Validation/healing summary artifact
├── testcases/
│   └── manual-test-cases.csv  # Manual test cases used for reference
├── tests/
│   ├── backend/
│   │   └── reqres.spec.ts
│   └── frontend/
│       └── saucedemo.spec.ts
├── utils/
│   └── ReqresApiClient.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── Readme.md
```

---

## Known Limitations

| Area | Limitation |
|---|---|
| **reqres.in auth enforcement** | Some Reqres endpoints do not enforce authentication and may return `200` for non-authorised requests |
| **API persistence** | Reqres is a demo API; create/update/delete operations are contract-validating only and do not persist real user state |
| **Scope** | This project covers Sauce Demo frontend flows and Reqres API scenarios only; it is not a general-purpose automation framework |

---

## Extending the Project

- Add new page objects under `pages/`
- Add more frontend scenarios in `tests/frontend/`
- Add more backend scenarios in `tests/backend/`
- Keep shared page fixtures in `fixtures/pageFixtures.ts`
- Use `utils/ReqresApiClient.ts` for reusable API requests
