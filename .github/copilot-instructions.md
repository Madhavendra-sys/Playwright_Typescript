<!-- .github/copilot-instructions.md - Guidance for AI coding agents working on this repo -->
# Playwright Automation (TypeScript) — Copilot Guidance

Purpose: Short, actionable notes to help AI agents be productive editing, running, and extending this Playwright project.

**Project Overview**:
- **Type**: Playwright test suite written in TypeScript using the built-in runner (`@playwright/test`).
- **Tests location**: `tests/` (see `tests/example.spec.ts`).
- **Config**: `playwright.config.ts` — primary source for testDir, projects, retries, reporter, and trace settings.

**Key files**:
- `playwright.config.ts` — test runner configuration (important lines: `testDir: './tests'`, `reporter: 'html'`, `trace: 'on-first-retry'`, projects list).
- `tests/*.spec.ts` — test files; follow `test('desc', async ({ page }) => { ... })` pattern and import from `@playwright/test`.
- `package.json` — currently no `scripts` are defined; devDeps include `@playwright/test` and `@types/node`.

**How to run locally (PowerShell)**:
- Install deps and Playwright browsers:
```
npm install
npx playwright install
```
- Run entire suite:
```
npx playwright test
```
- Run a single file or test:
```
npx playwright test tests/example.spec.ts
npx playwright test -g "get started link"
```
- Run with a specific browser/project:
```
npx playwright test -p chromium
```
- Headed / debug modes (PowerShell):
```
$env:PWDEBUG=1; npx playwright test
npx playwright test --headed
npx playwright test --debug
```
- View HTML report (after run):
```
npx playwright show-report
```

**Project-specific conventions & patterns**:
- Tests live in `tests/` and use `.spec.ts` naming.
- Prefer Playwright role selectors as in `tests/example.spec.ts` (`page.getByRole(...)`).
- `playwright.config.ts` enables cross-browser projects (chromium, firefox, webkit); use `-p <name>` to target one.
- `trace: 'on-first-retry'` means traces are collected only when tests are retried — use `npx playwright show-trace <path>` to inspect.
- CI behavior: `forbidOnly` and `retries/workers` are toggled by `process.env.CI` in the config — set `CI=true` on CI.

**Editing / PR guidance for agents**:
- When adding a test, put it under `tests/` and follow the existing `@playwright/test` import style.
- Do not change `type: "commonjs"` in `package.json` without explicit reason; tests and Playwright are compatible but changing module type can affect imports.
- If adding npm scripts, prefer:
  - `"test": "npx playwright test"` and
  - `"test:headed": "npx playwright test --headed"` (examples for humans; update `package.json` only when requested).

**Troubleshooting & quick checks**:
- If no browsers are found: run `npx playwright install`.
- If a test hangs, re-run with PowerShell debug environment to open the inspector and step through.
- Use `npx playwright show-report` to open the HTML report; traces can be examined with `npx playwright show-trace <trace.zip>`.

**Where to look next**:
- If present, check for `tsconfig.json`, `.env`, or custom helpers/fixtures (not currently in the repo) before changing test patterns.
- If adding CI config, ensure `CI=true` is set so `playwright.config.ts` applies intended CI settings.

Please review these notes and tell me any missing details (e.g., preferred npm scripts, CI provider, or additional test helpers) to iterate.
