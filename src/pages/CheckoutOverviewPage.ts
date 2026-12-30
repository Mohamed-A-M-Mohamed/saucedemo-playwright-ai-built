import type { Locator, Page } from "@playwright/test";
import { parseCurrencyCents } from "../utils/currency";

export class CheckoutOverviewPage {
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly subtotal: Locator;
  readonly tax: Locator;
  readonly total: Locator;
  readonly finishButton: Locator;

  constructor(page: Page) {
    const items = page.locator('[data-test="inventory-item"]');
    this.itemNames = items.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.subtotal = page.locator('[data-test="subtotal-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.total = page.locator('[data-test="total-label"]');
    this.finishButton = page.getByRole("button", { name: "Finish" });
  }

  async calculateItemSubtotalCents(): Promise<number> {
    const prices = await this.itemPrices.allTextContents();

    if (prices.length === 0) {
      throw new Error("Checkout overview has no item prices to total");
    }

    return prices.reduce((subtotal, price) => subtotal + parseCurrencyCents(price), 0);
  }

  async getItemNames(): Promise<string[]> {
    return (await this.itemNames.allTextContents()).map((name) => name.trim());
  }

  async getDisplayedSubtotalCents(): Promise<number> {
    return parseCurrencyCents((await this.subtotal.textContent()) ?? "");
  }

  async getTaxCents(): Promise<number> {
    return parseCurrencyCents((await this.tax.textContent()) ?? "");
  }

  async getTotalCents(): Promise<number> {
    return parseCurrencyCents((await this.total.textContent()) ?? "");
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
