import { expect, test } from "../../src/fixtures";
import { users } from "../../src/test-data/users";

test.describe("login", () => {
  test("logs in with the standard user", async ({ page, loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(inventoryPage.title).toHaveText("Products");
  });

  test("shows an error for a locked-out user", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.error).toContainText("Sorry, this user has been locked out");
  });

  test("shows an error when credentials are invalid", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("invalid_user", "invalid_password");

    await expect(loginPage.error).toContainText("Username and password do not match");
  });

  test("shows an error when required fields are blank", async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login("", "");

    await expect(loginPage.error).toContainText("Username is required");
  });
});
