import { expect, test } from "../../src/fixtures";

test.describe("cart", () => {
  test("keeps items across navigation and supports removal and continue shopping", async ({
    standardUserInventoryPage,
    cartPage,
    page,
  }) => {
    const products = await standardUserInventoryPage.getProducts();
    const selectedProducts = products.slice(0, 2);

    for (const product of selectedProducts) {
      await standardUserInventoryPage.addProductToCart(product.name);
    }

    await expect(standardUserInventoryPage.cartBadge).toHaveText(String(selectedProducts.length));
    await standardUserInventoryPage.openCart();
    await expect(page).toHaveURL(/\/cart\.html$/);
    await expect(cartPage.itemNames).toHaveText(selectedProducts.map((product) => product.name));

    await cartPage.continueShopping();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await standardUserInventoryPage.openCart();

    await expect(cartPage.itemNames).toHaveText(selectedProducts.map((product) => product.name));
    await cartPage.removeItem(selectedProducts[0].name);
    await expect(cartPage.itemNames).toHaveText([selectedProducts[1].name]);
  });
});
