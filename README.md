# Playwright Automation Framework Template

This repository is a starter framework for enterprise-ready Playwright automation using TypeScript, Page Object Model, Allure reporting, and cross-browser support.

## Prerequisites

- Node.js LTS >= 18 (works with 16+ but 18+ recommended)
- npm or yarn

## Initialization from scratch

```powershell
# clone repo
# inside workspace
npm install
npx playwright install  # install browser binaries
```

You can use the existing `package.json` scripts:

```powershell
npm run test            # run all tests in headless mode
npm run test:headed     # run tests with visible browsers
npm run test:debug      # run with debugger attached
npm run report          # open built-in HTML report
npm run allure:generate # generate Allure report
npm run allure:open     # open Allure report
```

Environment configuration and test data are loaded via helper utilities in `src/utils`.
Use `loadEnvConfig()` to pull base URLs or other settings, and `loadTestData()` for JSON-driven data sets.
To change environments:

```powershell
$env:TEST_ENV="uat"; npm run test
```

## Folder structure

```
/
  package.json
  tsconfig.json
  playwright.config.ts
  global-setup.ts
  global-teardown.ts
  config/
    staging.json
    uat.json
  src/
    fixtures.ts
    pages/
      basePage.ts
      loginPage.ts
    utils/
      constants.ts
      helpers.ts
  tests/
    login.spec.ts
  test-data/
    users.json
  .github/
    workflows/ci.yml
```

Refer to the `.github` folder for a GitHub Actions example.
