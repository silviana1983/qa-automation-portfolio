import { test, expect } from "@playwright/test";

test("POST /posts accepts an invalid payload", async ({ request }) => {
  const invalidPost = {
    userId: "not-a-number",
    title: "",
    body: "",
  };
  const response = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: invalidPost,
    },
  );

  expect(response.status()).toBe(201);
  expect(response.headers()["content-type"]).toContain("application/json");

  const responseBody = await response.json();
  expect(responseBody.userId).toBe(invalidPost.userId);
  expect(responseBody.title).toBe(invalidPost.title);
  expect(responseBody.body).toBe(invalidPost.body);
  expect(Number.isInteger(responseBody.id) && responseBody.id > 0).toBe(true);
});
