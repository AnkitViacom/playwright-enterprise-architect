import { expect, test } from "@playwright/test";
test.describe("Day 1 - Login smoke test", () => {
  test("should verify Playwright setup and user facing locators", async ({
    page,
  }) => {
    await page.goto("https://playwright.dev");

    // 2. Click the "Get started" link
    await page.getByRole("link", { name: "Get started" }).click();

    // 3. Verify the Installation heading is visible
    await expect(
      page.getByRole("heading", { name: "Installation" }),
    ).toBeVisible();
  });
});
