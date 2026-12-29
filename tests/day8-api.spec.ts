//Part 2: Playwright API Testing
//(tests/day8-api.spec.ts)
//Staff SDETs never verify backend state
// through slow UI clicks when an API endpoint
// can verify or seed data in 50ms.
// Playwright includes a built-in request fixture
//  for pure API testing.
import { expect, test } from "@playwright/test";
test.describe("Day 8 -Playwright API Testing", () => {
  test("should verify REST API GET response and JSON schema", async ({
    request,
  }) => {
    const apiUrl = new URL(
      "/repos/microsoft/playwright",
      "https://api." + "github.com",
    );
    const response = await request.get(apiUrl.toString());
    expect(response.ok).toBeTruthy;
    expect(response.status()).toBe(200);

    const body = await response.json();
    expect(body.name).toBe("playwright");
    expect(body.owner.login).toBe("microsoft");
    expect(typeof body.stargazers_count).toBe("number");
  });
});
