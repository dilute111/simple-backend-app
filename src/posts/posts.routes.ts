import { Router } from "express";
import { readCreatePost } from "./create-post.js";
import {
  createPost,
  deletePost,
  findPost,
  listPosts,
  updatePost,
} from "./posts.service.js";

export const postsRouter = Router();

function readPostId(value: string): number | null {
  if (!/^[1-9]\d*$/.test(value)) {
    return null;
  }

  return Number(value);
}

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

postsRouter.put("/:id", async (req, res) => {
  const id = readPostId(req.params.id);

  if (id === null) {
    res.status(400).json({ error: "Нужен числовой id" });
    return;
  }

  const input = readCreatePost(req.body);

  if (!input) {
    res.status(400).json({
      error: "Нужны author, title, content и picture",
    });
    return;
  }

  const existing = await findPost(id);

  if (!existing) {
    res.status(404).json({ error: "Пост не найден" });
    return;
  }

  const post = await updatePost(id, input);
  res.status(200).json(post);
});

postsRouter.delete("/:id", async (req, res) => {
  const id = readPostId(req.params.id);

  if (id === null) {
    res.status(400).json({ error: "Нужен числовой id" });
    return;
  }

  const existing = await findPost(id);

  if (!existing) {
    res.status(404).json({ error: "Пост не найден" });
    return;
  }

  const post = await deletePost(id);
  res.status(200).json(post);
});
