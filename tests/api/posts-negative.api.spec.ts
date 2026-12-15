import { test, expect } from "@playwright/test";

test("GET /posts/9999 handles a nonexistent post", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/9999",
  );

  expect(response.status()).toBe(404);
  expect(response.headers()["content-type"]).toContain("application/json");

  const responseBody = await response.json();

  expect(responseBody).toEqual({});
});
