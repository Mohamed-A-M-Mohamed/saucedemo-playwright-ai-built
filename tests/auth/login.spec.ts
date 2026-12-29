import { expect, test } from "@playwright/test";
import { LoginPage } from "../../src/pages/LoginPage.js";
import { users } from "../../src/test-data/users.js";

test.describe("login", () => {
  test("logs in with the standard user", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);

    await expect(page).toHaveURL(/\/inventory\.html$/);
    await expect(page.locator('[data-test="title"]')).toHaveText("Products");
  });

  test("shows an error for a locked-out user", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);

    await expect(loginPage.error).toContainText("Sorry, this user has been locked out");
  });

  test("shows an error when credentials are invalid", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login("invalid_user", "invalid_password");

    await expect(loginPage.error).toContainText("Username and password do not match");
  });

  test("shows an error when required fields are blank", async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login("", "");

    await expect(loginPage.error).toContainText("Username is required");
  });
});
