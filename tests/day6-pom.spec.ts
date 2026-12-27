import { test } from "@playwright/test";
import { PlaywrightHomePage } from "../src/pages/PlaywrightHomePage";

test.describe("'Day 6 - Page Object Model Verification", () => {
  test("should navigate to Installation using page Object", async ({
    page,
  }) => {
    const homePage = new PlaywrightHomePage(page);

    await homePage.open();
    await homePage.clickGetStarted();
    await homePage.verifyInstallationVisible();
  });
});
