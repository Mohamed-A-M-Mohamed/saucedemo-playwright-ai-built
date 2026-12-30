import type { Locator, Page } from "@playwright/test";
import { parseCurrencyCents } from "../utils/currency";

export type CartItem = {
  name: string;
  priceCents: number;
};

export class CartPage {
  readonly title: Locator;
  readonly items: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;
  readonly continueShoppingButton: Locator;
  readonly checkoutButton: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.items = page.locator('[data-test="inventory-item"]');
    this.itemNames = this.items.locator('[data-test="inventory-item-name"]');
    this.itemPrices = this.items.locator('[data-test="inventory-item-price"]');
    this.continueShoppingButton = page.getByRole("button", { name: "Continue Shopping" });
    this.checkoutButton = page.getByRole("button", { name: "Checkout" });
  }

  async getItems(): Promise<CartItem[]> {
    const [names, prices] = await Promise.all([
      this.itemNames.allTextContents(),
      this.itemPrices.allTextContents(),
    ]);

    if (names.length !== prices.length) {
      throw new Error(
        `Cart item names and prices are out of sync: ${names.length} names, ${prices.length} prices`,
      );
    }

    return names.map((name, index) => ({
      name: name.trim(),
      priceCents: parseCurrencyCents(prices[index]),
    }));
  }

  async removeItem(name: string): Promise<void> {
    await this.itemRow(name).getByRole("button", { name: "Remove" }).click();
  }

  async continueShopping(): Promise<void> {
    await this.continueShoppingButton.click();
  }

  async checkout(): Promise<void> {
    await this.checkoutButton.click();
  }

  private itemRow(name: string): Locator {
    return this.items.filter({ has: this.page.getByText(name, { exact: true }) });
  }
}
