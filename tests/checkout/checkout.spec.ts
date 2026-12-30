import { expect, test } from "../../src/fixtures";

test.describe("checkout", () => {
  test("validates required information and allows cancelling checkout", async ({
    standardUserInventoryPage,
    cartPage,
    checkoutInformationPage,
    page,
  }) => {
    const [product] = await standardUserInventoryPage.getProducts();

    await standardUserInventoryPage.addProductToCart(product.name);
    await standardUserInventoryPage.openCart();
    await cartPage.checkout();

    await checkoutInformationPage.continue();
    await expect(checkoutInformationPage.error).toContainText("First Name is required");

    await checkoutInformationPage.firstName.fill("Ada");
    await checkoutInformationPage.continue();
    await expect(checkoutInformationPage.error).toContainText("Last Name is required");

    await checkoutInformationPage.lastName.fill("Lovelace");
    await checkoutInformationPage.continue();
    await expect(checkoutInformationPage.error).toContainText("Postal Code is required");

    await checkoutInformationPage.postalCode.fill("10001");
    await checkoutInformationPage.cancel();
    await expect(page).toHaveURL(/\/cart\.html$/);
  });

  test("completes a purchase and verifies the computed totals", async ({
    standardUserInventoryPage,
    cartPage,
    checkoutInformationPage,
    checkoutOverviewPage,
    checkoutCompletePage,
    inventoryPage,
    page,
  }) => {
    const selectedProducts = (await standardUserInventoryPage.getProducts()).slice(0, 2);

    for (const product of selectedProducts) {
      await standardUserInventoryPage.addProductToCart(product.name);
    }

    await standardUserInventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText(selectedProducts.map((product) => product.name));
    await cartPage.checkout();
    await checkoutInformationPage.fillInformation("Ada", "Lovelace", "10001");
    await checkoutInformationPage.continue();

    await expect(checkoutOverviewPage.itemNames).toHaveText(
      selectedProducts.map((product) => product.name),
    );
    const itemSubtotalCents = await checkoutOverviewPage.calculateItemSubtotalCents();
    const displayedSubtotalCents = await checkoutOverviewPage.getDisplayedSubtotalCents();
    const taxCents = await checkoutOverviewPage.getTaxCents();
    const totalCents = await checkoutOverviewPage.getTotalCents();

    expect(displayedSubtotalCents).toBe(itemSubtotalCents);
    expect(itemSubtotalCents + taxCents).toBe(totalCents);

    await checkoutOverviewPage.finish();
    await expect(page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(checkoutCompletePage.confirmation).toHaveText("Thank you for your order!");

    await checkoutCompletePage.backHome();
    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });
});
