import { expect, test } from "@playwright/test";

test("loads the prototype and starts the game", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/PROJECT HOMESTEAD/);
  await expect(page.locator("#game-root canvas")).toBeVisible();
  await page.getByText("START EXPLORING").click();
  await expect(page.locator("#game-root canvas")).toBeVisible();
  await page.keyboard.press("F1");
});
