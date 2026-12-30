import { expect, type Locator, type Page } from "@playwright/test";
import { parseCurrencyCents } from "../utils/currency";

export type InventoryProduct = {
  name: string;
  price: number;
};

export type InventorySortLabel =
  "Name (A to Z)" | "Name (Z to A)" | "Price (low to high)" | "Price (high to low)";

export class InventoryPage {
  readonly title: Locator;
  readonly productCards: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly productImages: Locator;
  readonly sortControl: Locator;
  readonly cartBadge: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.productCards = page.locator('[data-test="inventory-item"]');
    this.productNames = this.productCards.locator('[data-test="inventory-item-name"]');
    this.productPrices = this.productCards.locator('[data-test="inventory-item-price"]');
    this.productImages = this.productCards.getByRole("img");
    this.sortControl = page.getByRole("combobox", { name: "Sort products" });
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
    this.cartLink = page.locator('[data-test="shopping-cart-link"]');
  }

  async getProducts(): Promise<InventoryProduct[]> {
    await this.waitForProducts();

    const [names, prices] = await Promise.all([
      this.productNames.allTextContents(),
      this.productPrices.allTextContents(),
    ]);

    if (names.length !== prices.length) {
      throw new Error(
        `Product names and prices are out of sync: ${names.length} names, ${prices.length} prices`,
      );
    }

    return names.map((name, index) => ({
      name: name.trim(),
      price: parseCurrencyCents(prices[index]) / 100,
    }));
  }

  async sortBy(label: InventorySortLabel): Promise<void> {
    await this.sortControl.selectOption({ label });
  }

  async getProductNames(): Promise<string[]> {
    await this.waitForProducts();
    return (await this.productNames.allTextContents()).map((name) => name.trim());
  }

  async getProductPrices(): Promise<number[]> {
    await this.waitForProducts();
    return Promise.all(
      (await this.productPrices.allTextContents()).map((price) => parseCurrencyCents(price) / 100),
    );
  }

  async getProductPriceTexts(): Promise<string[]> {
    await this.waitForProducts();
    return (await this.productPrices.allTextContents()).map((price) => price.trim());
  }

  async getProductImageSources(): Promise<string[]> {
    await this.waitForProducts();
    const images = await this.productImages.all();
    const sources = await Promise.all(images.map((image) => image.getAttribute("src")));

    if (sources.some((source) => source === null)) {
      throw new Error("One or more inventory product images have no source");
    }

    return sources.map((source) => {
      if (source === null) {
        throw new Error("Inventory product image source unexpectedly became null");
      }
      return source;
    });
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }

  async addProductToCart(name: string): Promise<void> {
    await this.productCard(name).getByRole("button", { name: "Add to cart" }).click();
  }

  async removeProductFromCart(name: string): Promise<void> {
    await this.productCard(name).getByRole("button", { name: "Remove" }).click();
  }

  private productCard(name: string): Locator {
    return this.productCards.filter({
      has: this.page.getByText(name, { exact: true }),
    });
  }

  private async waitForProducts(): Promise<void> {
    await expect(this.productCards).not.toHaveCount(0);
  }
}
