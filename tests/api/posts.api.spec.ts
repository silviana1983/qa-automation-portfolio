import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import { postSchema } from "./schemas/post.schema";

const ajv = new Ajv();
const validatePost = ajv.compile(postSchema);

test("GET /posts/1 returns the expected post", async ({ request }) => {
  const response = await request.get(
    "https://jsonplaceholder.typicode.com/posts/1",
  );

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");

  const post = await response.json();

  expect(post.userId).toBe(1);
  expect(post.id).toBe(1);

  const isValidPost = validatePost(post);

  expect(isValidPost, JSON.stringify(validatePost.errors)).toBe(true);
});
