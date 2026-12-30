import { expect, test } from "../../src/fixtures";
import type { InventoryProduct, InventorySortLabel } from "../../src/pages/InventoryPage";
import { parseCurrencyCents } from "../../src/utils/currency";

const nameSortModes: {
  label: InventorySortLabel;
  compare: (left: InventoryProduct, right: InventoryProduct) => number;
}[] = [
  {
    label: "Name (A to Z)",
    compare: (left, right) => left.name.localeCompare(right.name),
  },
  {
    label: "Name (Z to A)",
    compare: (left, right) => right.name.localeCompare(left.name),
  },
];

const priceSortModes: {
  label: InventorySortLabel;
  compare: (left: number, right: number) => number;
}[] = [
  { label: "Price (low to high)", compare: (left, right) => left - right },
  { label: "Price (high to low)", compare: (left, right) => right - left },
];

test.describe("inventory", () => {
  test("shows the product list", async ({ standardUserInventoryPage }) => {
    const products = await standardUserInventoryPage.getProducts();

    expect(products).toHaveLength(6);
    expect(
      products.every((product) => product.name.length > 0 && Number.isFinite(product.price)),
    ).toBe(true);
  });

  for (const mode of nameSortModes) {
    test(`sorts products by ${mode.label}`, async ({ standardUserInventoryPage }) => {
      const products = await standardUserInventoryPage.getProducts();
      const expectedNames = [...products].sort(mode.compare).map((product) => product.name);

      await standardUserInventoryPage.sortBy(mode.label);

      await expect(standardUserInventoryPage.productNames).toHaveText(expectedNames);
    });
  }

  for (const mode of priceSortModes) {
    test(`sorts displayed prices using ${mode.label}`, async ({ standardUserInventoryPage }) => {
      const pricesBeforeSort = await standardUserInventoryPage.getProductPriceTexts();
      const expectedPrices = [...pricesBeforeSort].sort((left, right) =>
        mode.compare(parseCurrencyCents(left), parseCurrencyCents(right)),
      );

      await standardUserInventoryPage.sortBy(mode.label);

      await expect(standardUserInventoryPage.productPrices).toHaveText(expectedPrices);
    });
  }

  test("adds and removes a product while updating the cart badge", async ({
    standardUserInventoryPage,
  }) => {
    const [product] = await standardUserInventoryPage.getProducts();

    await standardUserInventoryPage.addProductToCart(product.name);
    await expect(standardUserInventoryPage.cartBadge).toHaveText("1");

    await standardUserInventoryPage.removeProductFromCart(product.name);
    await expect(standardUserInventoryPage.cartBadge).toBeHidden();
  });
});
