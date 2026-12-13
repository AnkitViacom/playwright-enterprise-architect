import { expect, test } from "@playwright/test";
import { AuthClient } from "../src/api/AuthClient";

test.describe("Authentication API", () => {
  test("should return accessToken for valid user credentials", async ({
    request,
  }) => {
    const authClient = new AuthClient(request);

    const response = await authClient.login({
      username: "emilys",
      password: "emilyspass",
    });

    expect(response.username).toBe("emilys");
    expect(response.accessToken).toBeTruthy();
  });
});
