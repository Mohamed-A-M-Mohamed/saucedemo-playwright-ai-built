# Saucedemo Playwright: AI-built

![CI](https://github.com/Mohamed-A-M-Mohamed/saucedemo-playwright-ai-built/actions/workflows/ci.yml/badge.svg)

End-to-end test framework for [saucedemo.com](https://www.saucedemo.com) with **Playwright** and **TypeScript**, **built by GitHub Copilot (agent mode) from an empty folder** and reviewed by me at every step.

Sister repo: [saucedemo-playwright-portfolio](https://github.com/Mohamed-A-M-Mohamed/saucedemo-playwright-portfolio), the same app with a framework I wrote by hand. Comparison [below](#comparison-with-the-hand-built-repo).

## How this repo was built

1. **Plan:** in Plan mode, Copilot explored the live site through the Playwright MCP server and proposed test priorities, a structure and tooling. No files were changed.
2. **Review:** I sent feedback (no hardcoded totals, a locator strategy, less tooling, a pre-commit hook, small steps) and fixed one leftover by hand.
   Evidence: [original plan](docs/framework-plan-original.md) vs [final plan](docs/framework-plan.md).
3. **Build in five steps** in Agent mode: skeleton and login, inventory, cart and checkout, demo users. Terminal access: `npx` for the session only.
4. **Review each step:** run the tests myself, read the page objects and specs, send one round of fixes, then commit. The commit history shows each step and its fix round.

All decisions: [AI review log](docs/ai-review-log.md). Total cost: about 17 credits on the Copilot Free plan.

## What is covered

- **Login:** valid login, locked-out user, invalid credentials, blank fields
- **Inventory:** product list, all four sort modes (expected order computed from the page), add/remove with cart badge
- **Cart:** add and remove items, continue shopping, contents kept across navigation
- **Checkout:** required fields, cancel, full purchase, subtotal + tax = total computed from item prices
- **Demo users:** `performance_glitch_user` still logs in; a known `problem_user` defect as `test.fail`

45 runs across Chromium, Firefox and WebKit.

## Tech stack

- Playwright Test and TypeScript
- GitHub Actions on push and pull requests
- ESLint (typescript-eslint, eslint-plugin-playwright), Prettier, `tsc --noEmit`
- husky + lint-staged pre-commit hook
- Built with GitHub Copilot agent mode in IntelliJ, with the Playwright MCP server

## Project structure

```
src/
  pages/       LoginPage, InventoryPage, CartPage, CheckoutInformation/Overview/CompletePage
  fixtures/    page objects and a logged-in session for the tests
  test-data/   demo users
  utils/       currency parsing (prices in cents)
tests/
  auth/  inventory/  cart/  checkout/  demo-users.spec.ts
docs/          plans and AI review log
.github/workflows/  CI
```

## Getting started

```bash
npm install
npx playwright install
```

| Command                | What it does              |
| ---------------------- | ------------------------- |
| `npm test`             | All tests, three browsers |
| `npm run lint`         | ESLint                    |
| `npm run typecheck`    | TypeScript check          |
| `npm run format:check` | Prettier check            |

## Comparison with the hand-built repo

|                      | [saucedemo-playwright-portfolio](https://github.com/Mohamed-A-M-Mohamed/saucedemo-playwright-portfolio) | This repo                                                         |
| -------------------- | ------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------- |
| Framework written by | Me                                                                                                      | GitHub Copilot, from an empty folder                              |
| AI's role            | Playwright test agents in Claude Code added inventory tests                                             | Plans and writes everything                                       |
| My role              | Author and reviewer                                                                                     | Product owner and reviewer: plan, feedback, approvals, commits    |
| Evidence             | Review log, plan diff                                                                                   | Review log, plan v1 vs final, one commit per step plus fix rounds |

**What I learned**

- Both tools produced working, lint-clean code fast. Neither was ready to merge without review.
- Both made the **same kinds of mistakes**: asserting an order that isn't defined (equally priced products), selectors in tests, values that should be computed from the page.
- The same review rules caught them in both repos. The review is the part that doesn't change with the tool.
