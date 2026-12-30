import { expect, type Locator, type Page } from "@playwright/test";

export class CheckoutCompletePage {
  readonly confirmation: Locator;
  readonly backHomeButton: Locator;

  // Per attempt: how long to wait for the inventory page before clicking again.
  private static readonly ATTEMPT_TIMEOUT_MS = 1_000;

  constructor(private readonly page: Page) {
    this.confirmation = page.locator('[data-test="complete-header"]');
    this.backHomeButton = page.getByRole("button", { name: "Back Home", exact: true });
  }

  // In WebKit the Back Home click is sometimes lost right after the page appears.
  // Retry until the inventory opens; fails after the toPass limit if navigation is really broken.
  async backHome(): Promise<void> {
    await expect(async () => {
      await this.backHomeButton.click();
      await expect(this.page).toHaveURL(/inventory/, {
        timeout: CheckoutCompletePage.ATTEMPT_TIMEOUT_MS,
      });
    }).toPass();
  }
}
