import { test, expect } from "@playwright/test";
import Ajv from "ajv";
import { postSchema } from "./schemas/post.schema";

const ajv = new Ajv();
const validatePost = ajv.compile(postSchema);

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
  const isValidPost = validatePost(createdPost);

  expect(isValidPost, JSON.stringify(validatePost.errors)).toBe(true);
});
