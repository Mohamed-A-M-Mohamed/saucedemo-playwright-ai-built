# SauceDemo Playwright Portfolio

An end-to-end test framework for [SauceDemo](https://www.saucedemo.com) using Playwright and
TypeScript.

## Step 1 scope

This initial implementation provides:

- Playwright configuration for Chromium, Firefox, and WebKit
- TypeScript, ESLint, Prettier, Husky, and lint-staged
- A `LoginPage` page object
- An `InventoryPage` title locator and shared page-object fixtures
- Login happy-path and error-state tests
- GitHub Actions CI

## Setup

```bash
npm ci
npx playwright install
```

## Run login tests

```bash
npm run test:login
```

Run all configured browser projects:

```bash
npm test
```

## Quality checks

```bash
npm run typecheck
npm run lint
npm run format:check
```

## Locator strategy

Login locators prefer stable `data-test` attributes. The Login button uses an accessible role
because the role identifies the action without coupling it to markup.

## TypeScript module setup

The project does not opt into Node.js ESM with `"type": "module"`: it has no runtime module
requirement that benefits from that setting. TypeScript uses Node16 module resolution in CommonJS
mode, which works with Playwright's TypeScript transpilation and extensionless relative imports.
