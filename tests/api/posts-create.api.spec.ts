import { test, expect } from "@playwright/test";
import { createSchemaValidator } from "./helpers/schema-validator";
import { postSchema } from "./schemas/post.schema";

const validatePost = createSchemaValidator(postSchema);

test("POST /posts creates a new post", async ({ request }) => {
  const newPost = {
    userId: 1,
    title: "API testing with Playwright",
    body: "Creating a post through a POST request.",
  };

  const response = await request.post(
    "https://jsonplaceholder.typicode.com/posts",
    {
      data: newPost,
    },
  );

  expect(response.status()).toBe(201);
  expect(response.headers()["content-type"]).toContain("application/json");
  const createdPost = await response.json();
  expect(createdPost.userId).toBe(newPost.userId);
  expect(createdPost.title).toBe(newPost.title);
  expect(createdPost.body).toBe(newPost.body);

  const validation = validatePost(createdPost);

  expect(validation.valid, validation.errors).toBe(true);
});
