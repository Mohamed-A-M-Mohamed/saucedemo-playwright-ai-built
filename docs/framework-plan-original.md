## Problem

Build a public Playwright + TypeScript end-to-end framework for saucedemo.com that demonstrates practical QA automation for job applications.

## Approach

- Use a small POM-based suite with fixture-provided test data and isolated browser state.
- Prioritize revenue-critical and high-risk flows, then add focused demo-user behavior and browser-level checks.
- Keep the framework concise and portfolio-readable rather than exhaustive.

## Proposed test priorities

1. Standard-user happy path: login, add/remove cart items, checkout information, overview totals, finish, and back-home behavior.
2. Authentication and access: valid login, locked-out user, invalid credentials, blank fields, and direct protected-URL/session checks.
3. Cart behavior: continue shopping, empty cart, quantity, remove item, and cart retention across navigation.
4. Checkout validation and calculations: required fields, cancel/back navigation, item subtotal, tax, and total consistency.
5. Inventory behavior: product details, all sorting modes, add/remove state, cart badge, and menu/reset behavior.
6. Demo-user variations: problem_user UI defects, performance_glitch_user latency, error_user behavior, and visual_user layout/visual checks.
7. Cross-browser and responsive smoke coverage for Chromium, Firefox, and WebKit plus key mobile viewports.

## Project structure

- `src/pages/`: LoginPage, InventoryPage, CartPage, CheckoutInformationPage, CheckoutOverviewPage, CheckoutCompletePage, and MenuComponent.
- `src/fixtures/`: Playwright fixtures for authenticated sessions and shared page objects.
- `src/test-data/`: users, checkout customers, products, and expected totals.
- `src/utils/`: calculation and shared assertion helpers only when useful.
- `tests/`: behavior-focused specs grouped by login, inventory, cart, and checkout.
- `playwright.config.ts`: projects, base URL, traces, screenshots, video, retries, and workers.
- `package.json`, `tsconfig.json`, ESLint/Prettier configuration, and CI workflow.
- `README.md`: setup, run commands, coverage rationale, and demo-user notes.

## Tooling

- Playwright Test + TypeScript.
- Chromium, Firefox, and WebKit; add mobile Chromium/WebKit smoke projects only if CI runtime remains reasonable.
- GitHub Actions on pull requests and main; shards or matrix execution if suite size warrants it.
- ESLint + typescript-eslint, Prettier, and `tsc --noEmit`.
- Playwright HTML report; JSON/JUnit output for CI where useful; trace/screenshot/video retained on failure.

## Not in scope

- Real payment processing: Sauce Demo has no real transaction backend.
- Backend/API, database, security, and third-party social/marketing links: outside this UI's controllable system boundaries.
- Exhaustive visual-pixel testing: add representative visual checks only, not a snapshot for every screen.
- Every demo-user combination: it is high-maintenance and low-value beyond representative defect/latency scenarios.
- Random stress/performance benchmarking: use demo-user-specific evidence rather than pretend it measures production performance.
