# SauceDemo Playwright Portfolio

An end-to-end test framework for [SauceDemo](https://www.saucedemo.com) using Playwright and
TypeScript.

## Implemented so far

The current framework includes:

- Playwright configuration for Chromium, Firefox, and WebKit
- TypeScript, ESLint, Prettier, Husky, and lint-staged
- Login, inventory, cart, and checkout page objects provided through shared fixtures
- Login happy-path and error-state tests
- Inventory product-list, dynamic four-mode sorting, and add/remove cart-badge tests
- Cart navigation, persistence, and removal tests
- Checkout validation, cancellation, completion, and computed-total checks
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

Page objects use stable `data-test` attributes where available and accessible roles for user-facing
controls. Tests assert through page-object locators rather than querying the DOM directly.

## TypeScript module setup

The project does not opt into Node.js ESM with `"type": "module"`: it has no runtime module
requirement that benefits from that setting. TypeScript uses Node16 module resolution in CommonJS
mode, which works with Playwright's TypeScript transpilation and extensionless relative imports.
