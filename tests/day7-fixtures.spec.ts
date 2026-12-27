import { test } from "../src/fixtures/baseTest";

test.describe("Day 7 - Custom Fixture Verification", () => {
  test("should navigate using injected homepage fixture", async ({
    homePage,
  }) => {
    await homePage.open();
    await homePage.clickGetStarted();
    await homePage.verifyInstallationVisible();
  });
});
