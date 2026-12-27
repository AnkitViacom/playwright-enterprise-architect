import { expect, type Locator, type Page } from "@playwright/test";

export class PlaywrightHomePage {
  private readonly page: Page;
  private readonly getStartedLink: Locator;
  private readonly installationHeading: Locator;

  constructor(page: Page) {
    this.page = page;
    this.getStartedLink = page.getByRole("link", { name: "Get started" });
    this.installationHeading = page.getByRole("heading", {
      name: "Installation",
    });
  }

  async open(): Promise<void> {
    await this.page.goto("https://playwright.dev");
  }

  async clickGetStarted(): Promise<void> {
    await this.getStartedLink.click();
  }

  async verifyInstallationVisible(): Promise<void> {
    await expect(this.installationHeading).toBeVisible();
  }
}
