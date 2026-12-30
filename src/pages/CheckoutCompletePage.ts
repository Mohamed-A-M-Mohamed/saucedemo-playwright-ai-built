import type { Locator, Page } from "@playwright/test";

export class CheckoutCompletePage {
  readonly confirmation: Locator;
  readonly backHomeButton: Locator;

  constructor(page: Page) {
    this.confirmation = page.locator('[data-test="complete-header"]');
    this.backHomeButton = page.getByRole("button", { name: "Back Home" });
  }

  async backHome(): Promise<void> {
    await this.backHomeButton.click();
  }
}
