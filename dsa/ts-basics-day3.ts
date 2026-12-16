interface TestConfig {
  browser: string;
  baseUrl: string;
  retries?: number;
}

const localConfig: TestConfig = {
  browser: "chromium",
  baseUrl: "http://playwright.dev",
};

function printConfig(config: TestConfig): void {
  console.log("Browser:", config.browser);
  console.log("BaseUrl", config.baseUrl);
  const retryCount = config.retries ?? 1;
  console.log("Retries:", retryCount);
}

printConfig(localConfig);
