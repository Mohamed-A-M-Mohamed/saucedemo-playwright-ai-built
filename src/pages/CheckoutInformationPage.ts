import { expect, type Locator, type Page } from "@playwright/test";

export class CheckoutInformationPage {
  readonly form: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly error: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;

  // Per attempt: how long to wait for the overview page before trying again.
  private static readonly ATTEMPT_TIMEOUT_MS = 1_000;

  constructor(private readonly page: Page) {
    this.form = page.getByRole("form", { name: "Checkout information" });
    this.firstName = this.form.locator('[data-test="firstName"]');
    this.lastName = this.form.locator('[data-test="lastName"]');
    this.postalCode = this.form.locator('[data-test="postalCode"]');
    this.error = this.form.locator('[data-test="error"]');
    this.continueButton = this.form.getByRole("button", { name: "Continue", exact: true });
    this.cancelButton = this.form.getByRole("button", { name: "Cancel", exact: true });
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  // The form can reset itself shortly after it appears (seen in WebKit), wiping typed values.
  // Retry fill + Continue until the overview opens; fails after the toPass limit if the form is really broken.
  async submitInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await expect(async () => {
      await this.fillInformation(firstName, lastName, postalCode);
      await this.continueButton.click();
      await expect(this.page).toHaveURL(/checkout-step-two/, {
        timeout: CheckoutInformationPage.ATTEMPT_TIMEOUT_MS,
      });
    }).toPass();
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }
}
