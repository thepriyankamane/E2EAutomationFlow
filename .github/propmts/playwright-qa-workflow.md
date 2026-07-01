# Agentic Playwright QA Workflow

## Configuration

Input

- Excel: /testcases/manual-test-cases.csv

Automation

- Framework: Playwright + TypeScript
- Pattern: Page Object Model
- Browsers: Chromium, Firefox, WebKit

---

# Objective

Use the Excel workbook as the single source of truth to:

1. Discover test cases.
2. Perform exploratory testing using Playwright MCP.
3. Generate Playwright automation.
4. Execute and heal failing tests.
5. Produce a consolidated execution report.

Reuse the existing project wherever possible.

---

# Global Rules

Before starting:

- Inspect the workspace.
- Detect an existing Playwright project.
- Detect existing Page Objects, Fixtures, Utilities and Tests.
- Reuse existing code before creating new files.
- Create only missing components.
- Preserve existing coding conventions.
- Never modify business logic.

Coding Standards

- TypeScript
- Page Object Model
- Fixtures
- async/await
- Strict typing
- expect() assertions
- No hardcoded waits
- Auto waiting
- Reusable methods

Preferred Locators

1. getByTestId()
2. getByRole()
3. getByLabel()
4. getByPlaceholder()
5. locator()

Avoid XPath unless no stable locator exists.

---

# Phase 1 — Discover & Explore

Use the Planner and Playwright MCP.

From the Excel workbook:

- Detect worksheets containing test cases.
- Identify available columns automatically.
- Preserve execution order.
- Treat missing fields as optional.

For each discovered test case:

- Execute manually.
- Verify expected behaviour.
- Capture screenshots for important states.
- Record stable selectors.
- Record navigation flow.
- Record waits.
- Record validation messages.
- Record dynamic UI behaviour.
- Record defects.

Output

```
exploration/
    manual-execution.md
    screenshots/
```

---

# Phase 2 — Generate, Execute & Heal

Use the Generator Agent.

Input

- Excel/CSV workbook
- exploration/manual-execution.md

Generate or update only what is required:

```
pages/
fixtures/
tests/
utils/
```

Reuse existing Page Objects whenever possible.

Execute

```bash
npx playwright test
```

If failures occur:

Invoke the Healer Agent.

Heal only:

- selectors
- waits
- timing
- flaky assertions

Do not:

- change business logic
- remove validations
- disable tests
- create unnecessary files
- create new files unless they are required to complete the task
- create duplicate files when existing artifacts can be reused

Retry after each fix.

Maximum:

3 healing attempts per failing test.

If healing still fails:

Capture:

- trace
- screenshot
- video
- console logs

Generate

```
reports/healing-summary.md
```

---

# Phase 3 — Final Report

Generate

```
reports/test-execution-report.md
```

Include

- Test discovery summary
- Manual execution summary
- Automation summary
- Healing summary
- Pass / Fail metrics
- Coverage summary
- Defects
- Screenshots
- Risks
- Recommendations

---

# Execution Flow

```
Excel/CŠV
      │
      ▼
Planner
      │
      ▼
Playwright MCP
      │
      ▼
Generator
      │
      ▼
Playwright Test
      │
      ▼
Healer
      │
      ▼
Final Report
```

Execution Rules

- Execute phases sequentially.
- Reuse outputs from previous phases.
- Reuse project artifacts whenever possible.
- Do not duplicate code.
- Stop only for blocking issues and document the reason.