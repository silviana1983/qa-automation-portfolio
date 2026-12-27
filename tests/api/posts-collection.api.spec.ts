import { test, expect } from "@playwright/test";
import { createSchemaValidator } from "./helpers/schema-validator";
import { postSchema } from "./schemas/post.schema";

const validatePost = createSchemaValidator(postSchema);

test("GET /posts returns a collection of posts", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts",
  );

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");

  const posts = await response.json();

  expect(Array.isArray(posts)).toBe(true);
  expect(posts.length).toBeGreaterThan(0);
  expect(posts).toHaveLength(100);

  for (const post of posts) {
    const validation = validatePost(post);

    expect(validation.valid, validation.errors).toBe(true);
  }
});
