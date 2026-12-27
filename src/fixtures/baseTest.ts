import { test as base } from "@playwright/test";
import { PlaywrightHomePage } from "../pages/PlaywrightHomePage";

//Quick Line Breakdown
//• test as base: Imports Playwright's default test function under an alias so we can extend it without a naming conflict.
//• type MyFixtures: Declares the custom fixture property (homePage) and its TypeScript type (PlaywrightHomePage) so tests get full autocomplete.
//• await use(homePage): Hands the initialized homePage instance directly to your test function—and if you ever need teardown logic after a test finishes, it runs right after await use(...).

type MyFixtuers = {
  homePage: PlaywrightHomePage;
};

export const test = base.extend<MyFixtuers>({
  homePage: async ({ page }, use) => {
    const homePage = new PlaywrightHomePage(page);
    await use(homePage);
  },
});

export { expect } from "@playwright/test";
