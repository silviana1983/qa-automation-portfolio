import { test, expect } from "@playwright/test";

test("DELETE /posts/1 deletes an existing post", async ({ request }) => {
  const response = await request.delete(
    "https://jsonplaceholder.typicode.com/posts/1",
  );

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");

  const responseBody = await response.json();

  expect(responseBody).toEqual({});
});
