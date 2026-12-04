import { Router } from "express";
import { readCreatePost } from "./create-post.js";
import { createPost, listPosts } from "./posts.service.js";

export const postsRouter = Router();

postsRouter.get("/", async (_req, res) => {
  const posts = await listPosts();
  res.json(posts);
});

postsRouter.post("/", async (req, res) => {
  const input = readCreatePost(req.body);

  if (!input) {
    res.status(400).json({
      error: "Нужны author, title, content и picture",
    });
    return;
  }

  const post = await createPost(input);
  res.status(201).json(post);
});
