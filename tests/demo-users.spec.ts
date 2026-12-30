import { expect, test } from "../src/fixtures";
import { users } from "../src/test-data/users";

test("performance glitch user can log in and reach inventory", async ({
  loginPage,
  inventoryPage,
  page,
}) => {
  await loginPage.goto();
  await loginPage.login(users.performanceGlitch.username, users.performanceGlitch.password);

  await expect(page).toHaveURL(/\/inventory\.html$/);
  await expect(inventoryPage.title).toHaveText("Products", { timeout: 30_000 });
});

test("problem user displays a distinct product image for every item", async ({
  loginPage,
  inventoryPage,
}) => {
  test.fail(true, "Known problem_user defect: all inventory cards use the same fallback image.");

  await loginPage.goto();
  await loginPage.login(users.problem.username, users.problem.password);

  const imageSources = await inventoryPage.getProductImageSources();
  expect(new Set(imageSources).size).toBe(imageSources.length);
});
