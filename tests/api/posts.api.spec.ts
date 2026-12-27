import { test, expect } from "@playwright/test";
import { createSchemaValidator } from "./helpers/schema-validator";
import { postSchema } from "./schemas/post.schema";

const validatePost = createSchemaValidator(postSchema);

test("GET /posts/1 returns the expected post", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1",
  );

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");

  const post = await response.json();

  expect(post.userId).toBe(1);
  expect(post.id).toBe(1);

  const validation = validatePost(post);

  expect(validation.valid, validation.errors).toBe(true);
});
