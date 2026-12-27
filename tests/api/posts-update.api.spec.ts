import { test, expect } from "@playwright/test";
import { createSchemaValidator } from "./helpers/schema-validator";
import { postSchema } from "./schemas/post.schema";

const validatePost = createSchemaValidator(postSchema);

test("PUT /posts/1 updates an existing post", async ({ request }) => {
  const updatedPost = {
    userId: 1,
    title: "Updated API testing post",
    body: "Updating an existing post through a PUT request.",
  };

  const response = await request.put(
    "https://jsonplaceholder.typicode.com/posts/1",
    {
      data: updatedPost,
    },
  );

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");

  const responseBody = await response.json();

  expect(responseBody.id).toBe(1);
  expect(responseBody.title).toBe(updatedPost.title);
  expect(responseBody.userId).toBe(updatedPost.userId);
  expect(responseBody.body).toBe(updatedPost.body);
  const validation = validatePost(responseBody);

  expect(validation.valid, validation.errors).toBe(true);
});
