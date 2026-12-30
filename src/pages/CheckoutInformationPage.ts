import { expect, type Locator, type Page } from "@playwright/test";

export class CheckoutInformationPage {
  readonly form: Locator;
  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly postalCode: Locator;
  readonly error: Locator;
  readonly continueButton: Locator;
  readonly cancelButton: Locator;

  constructor(page: Page) {
    this.form = page.getByRole("form", { name: "Checkout information" });
    this.firstName = this.form.locator('[data-test="firstName"]');
    this.lastName = this.form.locator('[data-test="lastName"]');
    this.postalCode = this.form.locator('[data-test="postalCode"]');
    this.error = this.form.locator('[data-test="error"]');
    this.continueButton = this.form.getByRole("button", { name: "Continue", exact: true });
    this.cancelButton = this.form.getByRole("button", { name: "Cancel", exact: true });
  }

  async fillInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.fillAndCommit(this.firstName, firstName);
    await this.fillAndCommit(this.lastName, lastName);
    await this.fillAndCommit(this.postalCode, postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async cancel(): Promise<void> {
    await this.cancelButton.click();
  }

  private async fillAndCommit(field: Locator, value: string): Promise<void> {
    await field.click();
    await field.pressSequentially(value);
    await expect(field).toHaveValue(value);
    await field.press("Tab");
  }
}
