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
5. **Stress test (me):** the suite was green in every normal run, so I ran it 100 times in WebKit. That exposed three flakes; see [Flaky tests](#flaky-tests).

**Written by hand, not by Copilot:** one correction to the final plan, the two flake fixes (`submitInformation` and `backHome` retry until the next page opens, with a central `toPass` limit) and the docs.
All decisions: [AI review log](docs/ai-review-log.md). Total cost: about 30 credits on the Copilot Free plan.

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

## Flaky tests

The suite passed 45/45 in every normal run. A stress run (`--repeat-each=100 --workers=1` in WebKit) told a different story:

1. **Wrong button:** right after Checkout, the URL already pointed to the checkout form while the cart page was still on screen, and `getByRole('button', { name: 'Continue' })` clicked "Continue Shopping". I found it in the trace; with that evidence, Copilot fixed the locators.
2. **Form reset:** the checkout form sometimes cleared itself after the values were typed. Copilot's fix (type slowly, verify each value) reduced it but couldn't prevent a reset after the check. I replaced it with a retry of fill + Continue until the overview opens.
3. **Lost Back Home click:** Copilot called it unrelated and considered reruns. I fixed it the same way: retry until the inventory opens.

Result: 200/200 green in WebKit.

## Comparison with the hand-built repo

|                    | [Hand-built repo](https://github.com/Mohamed-A-M-Mohamed/saucedemo-playwright-portfolio) | This repo (AI-built)                                               |
| ------------------ | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------ |
| Page structure     | `BasePage` + shared components (`Header`, `SidebarMenu`)                                 | Flat page objects, no base class or components                     |
| Checkout           | One `CheckoutPage` for both steps                                                        | Separate Information, Overview and Complete pages                  |
| Report readability | `@step` decorator: named steps in the report                                             | None                                                               |
| Environments       | dotenv + `TEST_ENV` per stage                                                            | Base URL set in the config                                         |
| Debug support      | `chromium-demo` project (visible, slowed down)                                           | None                                                               |
| Type check         | None                                                                                     | `tsc --noEmit`                                                     |
| Login coverage     | Valid login, locked-out user                                                             | Also invalid credentials and blank fields                          |
| Checkout totals    | Not checked                                                                              | Subtotal + tax = total, computed from item prices                  |
| Sorting tests      | One test per sort mode                                                                   | One data-driven loop                                               |
| Flaky tests        | WebKit form-reset flake found and fixed (200/200)                                        | Three WebKit flakes, all found by my stress runs, not by the agent |

**What I learned**

- AI wrote more test cases, much faster. The hand-built repo has more framework engineering.
- Both AI tools made the same kinds of mistakes: asserting an undefined order, selectors in tests, values that should be computed. The same review rules caught them.
- **Green tests are not proof.** The agent's tests passed in every normal run; only a stress run and reading the trace showed they passed partly by luck. Finding that, and fixing causes instead of hiding them, was the human part.
